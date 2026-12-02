(() => {
  const state = {
    docs: [],
    cache: new Map(), // id -> raw markdown
    currentId: null,
    rawMode: false,
    filterText: ''
  };

  const els = {
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('backdrop'),
    openSidebar: document.getElementById('openSidebar'),
    closeSidebar: document.getElementById('closeSidebar'),
    docList: document.getElementById('docList'),
    globalSearch: document.getElementById('globalSearch'),
    searchStatus: document.getElementById('searchStatus'),
    globalResults: document.getElementById('globalResults'),
    totalDocsStat: document.getElementById('totalDocsStat'),
    currentCode: document.getElementById('currentCode'),
    currentFile: document.getElementById('currentFile'),
    tableFilter: document.getElementById('tableFilter'),
    filterBadge: document.getElementById('filterBadge'),
    toggleRaw: document.getElementById('toggleRaw'),
    copyMd: document.getElementById('copyMd'),
    githubLink: document.getElementById('githubLink'),
    toggleTheme: document.getElementById('toggleTheme'),
    fileWarning: document.getElementById('fileWarning'),
    markdownBody: document.getElementById('markdownBody'),
    rawBody: document.getElementById('rawBody'),
    tocList: document.getElementById('tocList')
  };

  // Theme
  const savedTheme = localStorage.getItem('tqth_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  els.toggleTheme.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('tqth_theme', next);
  });

  // Mobile sidebar
  function setSidebarOpen(open) {
    els.sidebar.classList.toggle('open', open);
    els.backdrop.classList.toggle('show', open);
  }
  els.openSidebar.addEventListener('click', () => setSidebarOpen(true));
  els.closeSidebar.addEventListener('click', () => setSidebarOpen(false));
  els.backdrop.addEventListener('click', () => setSidebarOpen(false));

  // Detect GitHub Pages URL -> link to source file on github.com
  function getGithubBlobUrl(filename) {
    const host = window.location.hostname;
    if (!host.endsWith('.github.io')) return null;
    const owner = host.split('.')[0];
    const parts = window.location.pathname.split('/').filter(Boolean);
    const repo = parts.length > 0 ? parts[0] : `${owner}.github.io`;
    return `https://github.com/${owner}/${repo}/blob/main/${filename}`;
  }

  // Fallback lightweight GFM renderer if marked CDN is blocked
  function fallbackMarkdown(md) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inline = (s) => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    const lines = md.split(/\r?\n/);
    let html = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.startsWith('#')) {
        const m = line.match(/^(#{1,6})\s+(.*)$/);
        if (m) {
          const lvl = m[1].length;
          html.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`);
          i++; continue;
        }
      }
      if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) {
        const splitRow = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.replace(/\\\|/g, '|').trim());
        const headers = splitRow(line);
        const aligns = splitRow(lines[i + 1]).map(c => c.endsWith(':') && c.startsWith(':') ? 'center' : (c.endsWith(':') ? 'right' : 'left'));
        html.push('<table><thead><tr>' + headers.map((h, idx) => `<th style="text-align:${aligns[idx] || 'left'}">${inline(h)}</th>`).join('') + '</tr></thead><tbody>');
        i += 2;
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          const cols = splitRow(lines[i]);
          html.push('<tr>' + cols.map((c, idx) => `<td style="text-align:${aligns[idx] || 'left'}">${inline(c)}</td>`).join('') + '</tr>');
          i++;
        }
        html.push('</tbody></table>');
        continue;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        html.push('<ul>');
        while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
          html.push(`<li>${inline(lines[i].slice(2))}</li>`);
          i++;
        }
        html.push('</ul>');
        continue;
      }
      html.push(`<p>${inline(line)}</p>`);
      i++;
    }
    return html.join('\n');
  }

  function renderMarkdownToHtml(md) {
    if (window.marked && typeof window.marked.parse === 'function') {
      const rawHtml = window.marked.parse(md, { gfm: true, breaks: false });
      return window.DOMPurify ? window.DOMPurify.sanitize(rawHtml) : rawHtml;
    }
    return fallbackMarkdown(md);
  }

  function slugify(text, used) {
    const base = text.toLowerCase().trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-') || 'section';
    let slug = base;
    let n = 1;
    while (used.has(slug)) slug = `${base}-${n++}`;
    used.add(slug);
    return slug;
  }

  function buildTocAndEnhance() {
    // Wrap tables in scrollable container
    els.markdownBody.querySelectorAll('table').forEach((tbl) => {
      if (!tbl.parentElement.classList.contains('table-scroll')) {
        const wrap = document.createElement('div');
        wrap.className = 'table-scroll';
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      }
    });

    // Build TOC
    const used = new Set();
    els.tocList.innerHTML = '';
    const headings = els.markdownBody.querySelectorAll('h1, h2, h3');
    headings.forEach((h) => {
      if (!h.id) h.id = slugify(h.textContent, used);
      if (h.tagName === 'H1') return;
      const li = document.createElement('li');
      li.className = h.tagName === 'H3' ? 'toc-h3' : 'toc-h2';
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      a.textContent = h.textContent;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      li.appendChild(a);
      els.tocList.appendChild(li);
    });

    // Intercept internal .md links
    els.markdownBody.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (!href) return;
      const cleaned = href.replace(/^\.\//, '');
      if (state.docs.some(d => d.id === cleaned)) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          loadDoc(cleaned);
        });
      }
    });
  }

  function applyTableFilter() {
    const q = state.filterText.trim().toLowerCase();
    const rows = els.markdownBody.querySelectorAll('tbody tr');
    let visible = 0;
    rows.forEach((tr) => {
      if (!q) {
        tr.classList.remove('filtered-out');
        visible++;
      } else {
        const match = tr.textContent.toLowerCase().includes(q);
        tr.classList.toggle('filtered-out', !match);
        if (match) visible++;
      }
    });
    if (q && rows.length > 0) {
      els.filterBadge.textContent = `${visible}/${rows.length}`;
      els.filterBadge.classList.remove('hidden');
    } else {
      els.filterBadge.classList.add('hidden');
    }
  }

  async function fetchMarkdown(id) {
    if (state.cache.has(id)) return state.cache.get(id);
    const res = await fetch(`./${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status} khi tải ${id}`);
    const txt = await res.text();
    state.cache.set(id, txt);
    return txt;
  }

  async function loadDoc(id, pushHash = true) {
    const doc = state.docs.find(d => d.id === id) || state.docs[0];
    if (!doc) return;
    state.currentId = doc.id;
    setSidebarOpen(false);

    if (pushHash) {
      const targetHash = `#doc=${encodeURIComponent(doc.id)}`;
      if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash);
    }

    els.docList.querySelectorAll('.doc-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.id === doc.id);
    });

    els.currentCode.textContent = doc.code;
    els.currentFile.textContent = doc.id;
    document.title = `${doc.code} — ${doc.title} | TQTH Docs`;

    const ghUrl = getGithubBlobUrl(doc.id);
    if (ghUrl) {
      els.githubLink.href = ghUrl;
      els.githubLink.classList.remove('hidden');
    } else {
      els.githubLink.classList.add('hidden');
    }

    els.fileWarning.classList.add('hidden');
    els.markdownBody.innerHTML = '<p style="color:var(--text-muted)">Đang tải tài liệu...</p>';

    try {
      const md = await fetchMarkdown(doc.id);
      els.rawBody.querySelector('code').textContent = md;
      els.markdownBody.innerHTML = renderMarkdownToHtml(md);
      buildTocAndEnhance();
      applyTableFilter();
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (err) {
      els.markdownBody.innerHTML = '';
      els.fileWarning.classList.remove('hidden');
      const isFileProto = window.location.protocol === 'file:';
      els.fileWarning.innerHTML = isFileProto
        ? `<strong>Không đọc được <code>${doc.id}</code> qua <code>file://</code></strong> do chính sách CORS của trình duyệt.<br/>Hãy mở bằng <strong>GitHub Pages</strong> hoặc chạy lệnh sau tại thư mục này: <code>python -m http.server 8080</code> rồi truy cập <code>http://localhost:8080</code>.`
        : `<strong>Lỗi tải tệp <code>${doc.id}</code></strong>: ${err.message}`;
    }
  }

  function renderSidebar() {
    els.docList.innerHTML = '';
    state.docs.forEach((doc) => {
      const btn = document.createElement('button');
      btn.className = 'doc-item';
      btn.dataset.id = doc.id;
      btn.innerHTML = `
        <span class="doc-code">${doc.code}</span>
        <div class="doc-meta">
          <div class="doc-title">${doc.title}</div>
          <div class="doc-cat">${doc.category}</div>
        </div>
      `;
      btn.addEventListener('click', () => loadDoc(doc.id));
      els.docList.appendChild(btn);
    });
    els.totalDocsStat.textContent = `${state.docs.length} tài liệu`;
  }

  // Raw / Copy / Filter handlers
  els.toggleRaw.addEventListener('click', () => {
    state.rawMode = !state.rawMode;
    els.toggleRaw.classList.toggle('active', state.rawMode);
    els.markdownBody.classList.toggle('hidden', state.rawMode);
    els.rawBody.classList.toggle('hidden', !state.rawMode);
  });

  els.copyMd.addEventListener('click', async () => {
    const md = state.cache.get(state.currentId) || '';
    if (!md) return;
    try {
      await navigator.clipboard.writeText(md);
      const old = els.copyMd.textContent;
      els.copyMd.textContent = 'Copied!';
      setTimeout(() => { els.copyMd.textContent = old; }, 1400);
    } catch {
      alert('Không thể copy tự động trên trình duyệt này.');
    }
  });

  els.tableFilter.addEventListener('input', (e) => {
    state.filterText = e.target.value;
    applyTableFilter();
  });

  // Global cross-doc search
  let preloadStarted = false;
  async function preloadAllDocs() {
    if (preloadStarted) return;
    preloadStarted = true;
    els.searchStatus.textContent = 'Đang lập chỉ mục toàn bộ file...';
    await Promise.allSettled(state.docs.map(d => fetchMarkdown(d.id)));
    els.searchStatus.textContent = `Đã sẵn sàng tìm trong ${state.cache.size}/${state.docs.length} file`;
  }

  els.globalSearch.addEventListener('focus', preloadAllDocs);

  let searchTimer = null;
  els.globalSearch.addEventListener('input', async (e) => {
    clearTimeout(searchTimer);
    const q = e.target.value.trim();
    if (!q) {
      els.globalResults.classList.add('hidden');
      els.globalResults.innerHTML = '';
      return;
    }
    await preloadAllDocs();
    searchTimer = setTimeout(() => {
      const ql = q.toLowerCase();
      const hits = [];
      for (const doc of state.docs) {
        const md = state.cache.get(doc.id);
        if (!md) continue;
        const lines = md.split(/\r?\n/);
        let count = 0;
        let firstLine = '';
        for (const ln of lines) {
          if (ln.toLowerCase().includes(ql)) {
            if (!firstLine) firstLine = ln.replace(/^\|+|\|+$/g, '').trim();
            count++;
          }
        }
        if (count > 0) hits.push({ doc, count, snippet: firstLine });
      }
      els.globalResults.classList.remove('hidden');
      if (hits.length === 0) {
        els.globalResults.innerHTML = `<div style="padding:8px;font-size:12px;color:var(--text-muted)">Không tìm thấy "${q}"</div>`;
        return;
      }
      els.globalResults.innerHTML = '';
      hits.forEach(({ doc, count, snippet }) => {
        const btn = document.createElement('button');
        btn.className = 'search-hit';
        btn.innerHTML = `
          <div class="search-hit-title">[${doc.code}] ${doc.title} (${count} dòng)</div>
          <div class="search-hit-snippet"></div>
        `;
        btn.querySelector('.search-hit-snippet').textContent = snippet;
        btn.addEventListener('click', async () => {
          await loadDoc(doc.id);
          els.tableFilter.value = q;
          state.filterText = q;
          applyTableFilter();
        });
        els.globalResults.appendChild(btn);
      });
    }, 120);
  });

  // Ctrl+K shortcut
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      els.globalSearch.focus();
      els.globalSearch.select();
    }
  });

  function getDocFromHash() {
    const m = window.location.hash.match(/doc=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : 'README.md';
  }

  window.addEventListener('hashchange', () => {
    const id = getDocFromHash();
    if (id !== state.currentId) loadDoc(id, false);
  });

  async function init() {
    try {
      const res = await fetch('./docs.json');
      if (!res.ok) throw new Error('Không tải được docs.json');
      state.docs = await res.json();
    } catch {
      state.docs = [
        { id: 'README.md', code: '00', title: 'Tổng quan & Mục lục', category: 'Tổng quan' },
        { id: '01_chinh_chien_npc_drops.md', code: '01', title: 'Chinh chiến NPC', category: 'Chiến đấu' },
        { id: '02_tam_bao.md', code: '02', title: 'Tầm bảo', category: 'Hoạt động' },
        { id: '03_det_thuong_minh.md', code: '03', title: 'Dệt & Thương Minh', category: 'Kinh tế' },
        { id: '04_cai_tien_and_snc.md', code: '04', title: 'Cải tiến & SNC', category: 'Nâng cấp' },
        { id: '05_than_thu.md', code: '05', title: 'Thần thú', category: 'Bồi dưỡng' },
        { id: '06_cho_den.md', code: '06', title: 'Chợ đen', category: 'Kinh tế' },
        { id: '07_cuong_hoa_thoi_luyen.md', code: '07', title: 'Cường hóa & Thôi luyện', category: 'Trang bị' },
        { id: '08_binh_chung_don_danh_ky_nang_nang_binh.md', code: '08', title: 'Binh chủng & Kỹ năng', category: 'Chiến đấu' },
        { id: '09_thue_and_buildings.md', code: '09', title: 'Thu thuế & Công trình', category: 'Thành trì' },
        { id: '10_giftcode.md', code: '10', title: 'Giftcode', category: 'Hệ thống' },
        { id: '11_uy_phai.md', code: '11', title: 'Ủy Phái (Ngựa & Phi Phong)', category: 'Trang bị' }
      ];
    }
    renderSidebar();
    loadDoc(getDocFromHash(), false);
  }

  init();
})();
