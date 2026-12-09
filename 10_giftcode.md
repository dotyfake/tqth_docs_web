Ran list workspace root contents
Ran search for arena win streak references
Analyzed DataVoDai.cs:L1-316
Analyzed DataVoDaiPlayer.cs:L1-88
Analyzed VoDaiManager.cs:L1-580
Ran search LienThang and VoDai in data and code
Ran list files in code and data folders
Analyzed code 1.py:L1-47
Analyzed readme.md:L1-100
Ran list parent test_tqth directory
Ran check dump and native library files
Ran check python and capstone availability · Exited with code 1
Ran check available disassemblers and python packages
Ran extract DataVoDai from 0512 dump.cs
Ran search string literals for arena win streak
Ran check for llvm-objdump or objdump on disk
Ran list DataVoDai and VoDaiManager methods from script.json
Ran disassemble NhanThuongLienThang and GetStringLienThang · Exited with code 1
Ran disassemble NhanThuongLienThang and GetStringLienThang
Analyzed output.txt:L1-239
Analyzed BuildingName.cs:L1-69
Ran check PlayerInfo and related class field layouts
Ran disassemble related DataVoDai, PlayerNew, and VoDaiManager methods
Analyzed output.txt:L1-455
Ran verify ARM64 constants, magic divisions, and VoDai building data
Ran check VoDai building definition and GetAllLevel logic
Ran inspect VoDai building slot count in extracted_data
Ran inspect obfuscated string getters for GetStringLienThang
Ran verify VoDaiManager callbacks and BacNew/LuaNew accessors

Thưởng liên thắng Võ Đài được xử lý trong `DataVoDai.NhanThuongLienThang(PlayerInfo p, bool isClient)` ([DataVoDai.cs](file:///e:/test_tqth/export/doty-a/data/DataVoDai.cs#L205-L207), đối chiếu mã máy tại `0x1446FC0` trong `libil2cpp.so`) và hiển thị qua `DataVoDai.GetStringLienThang(int v, int level)` ([DataVoDai.cs](file:///e:/test_tqth/export/doty-a/data/DataVoDai.cs#L78-L81)).

---

### 1. Công thức tính phần thưởng

Gọi:
- **`M`** (`ltMax`): mốc liên thắng đang nhận thưởng (`M ≥ 5`).
- **`L`** (`level`): cấp công trình **Võ Đài** (`BuildingInfos.GetAllLevel(BuildingName.VoDai)`, với `VoDai = 7` trong [BuildingName.cs](file:///e:/test_tqth/export/doty-a/data/BuildingName.cs#L32)).

Khi nhận thưởng (điều kiện `lt >= ltMax`), người chơi được cộng 4 loại tài nguyên (các phép chia đều là **chia nguyên, bỏ phần dư**):

| Tài nguyên | Field tương ứng | Công thức |
|---|---|---|
| **Bạc** | `PlayerInfo.BacNew` (`tainguyen._bac`) | `M × L × 100` |
| **Lúa** | `PlayerInfo.LuaNew` (`tainguyen._lua`) | `M × L × 20` |
| **Xu** | `tainguyen._xu` | `⌊(M × L) / 20⌋` |
| **Lượt (Quân lệnh)** | `tainguyen._luot` | `⌊M / 10⌋ + 2` *(không phụ thuộc cấp Võ Đài)* |

> **Ví dụ:** Công trình Võ Đài cấp **100**, nhận mốc **50 liên thắng**:
> - Bạc: `50 × 100 × 100 = 500.000`
> - Lúa: `50 × 100 × 20 = 100.000`
> - Xu: `⌊(50 × 100) / 20⌋ = 250`
> - Lượt: `⌊50 / 10⌋ + 2 = 7`

---

### 2. Các mốc liên thắng & cơ chế quay vòng

Sau mỗi lần nhận thưởng, mốc `ltMax` tự tăng theo quy tắc:
- **`5 → 10 → 20 → 50`**
- Từ **`50`** trở đi tăng **`+50`** mỗi mốc: **`50 → 100 → 150 → 200 → ... → 950 → 1000`**
- Khi nhận xong mốc **`1000`** (`ltMax >= 1000`):
  - Chuỗi liên thắng bị trừ đi 1000: `lt = lt - ltMax`
  - Mốc thưởng quay về **`ltMax = 5`** để nhận lại vòng mới.

---

### 3. Quy tắc tăng, tụt và reset chuỗi liên thắng (`lt`)

Theo `DataVoDai.SetValue(string s, int kq)` ([DataVoDai.cs](file:///e:/test_tqth/export/doty-a/data/DataVoDai.cs#L55-L58)):
- **Khi thắng (`kq == 1`):** `point += 5`, `lt += 1`.
- **Khi thua (`kq == 0`):** `point -= 3`, và `lt` **không về 0 ngay** mà tụt về **mốc bảo toàn gần nhất**:
  - `lt >= 50` → tụt về bội số 50 gần nhất: `⌊lt / 50⌋ × 50` *(vd: 73 → 50, 149 → 100)*
  - `20 ≤ lt ≤ 49` → tụt về `20`
  - `10 ≤ lt ≤ 19` → tụt về `10`
  - `5 ≤ lt ≤ 9` → tụt về `5`
  - `lt < 5` → tụt về `0`
- **Reset ngày (`ResetDay`):** Chỉ reset `luot = 5`, `luotB = 0`, `reward = true` — **không reset** `lt` và `ltMax`.
- **Reset mùa / Võ Đài (`ServerOnly.ResetLienThangVoDai` → `DataVoDai.ResetVd`):** Đặt lại `point = 1000`, `lt = 0`, `ltMax = 5`.