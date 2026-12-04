
---

### 1. Map Cát Mộc Nãi (`indexA = 1`, `indexL = 3`)

#### 🏹 Tiết Quy Nê (`nation = 3`, `id = 81`, viết tắt `TQN`)
- **Điều kiện mở khóa**: Đánh bại NPC `[12] Tiết Quy Nê` (Lv.154)
- **Giá chiêu mộ (`priceChieu`)**: `50,000`
- **Thuộc tính gốc (`Dũng / Thống(Kỹ) / Trí`)**: `110 / 85 / 91`
- **Chỉ số nền tướng**:
  - Máu nền (`healthBase`): `900`
  - Công nền (`damageBase` — Vật / Phép / Mưu): `400 / 0 / 0`
  - Thủ nền (`defend` — Vật / Phép / Mưu): `200 / 500 / 100`
- **Binh chủng (`id = 42`)**: **U Linh Nỗ Pháo** (`UL`) — *Nâng cấp của Nỗ Pháo Xa*
  - Hệ số binh chủng: Công `[96, 0, 0]` (`fixDamage = 100`), Thủ `[98, 95, 94]`, Lính `95`, Chính xác `+150`
  - Chỉ số gốc binh chủng: Lính `143`, Công `[120, 0, 0]`, Thủ `[41, 38, 21]`
  - **Đòn đánh thường (`donDanh = 49`)**: Tấn công **hàng dọc** (sát thương vật lý), có `30%` tỉ lệ gây độc `15%` trong `1` lượt.
  - **Kỹ năng (`KyNang = 0`)**: Không có kỹ năng nộ (`startEnergy = 0`, `maxEnergy = 0`).
  - **Nâng binh (4 bậc)**:
    1. `St +15`
    2. `Xuyen +10` | `Toxic +15`
    3. `ChinhXac +15` | `HutMau +30`
    4. `St +30` | `Toxic_St -50`

---

### 2. Map Xích Phong (`indexA = 1`, `indexL = 4`)

#### 🩸 Nghê San (`nation = 3`, `id = 82`, viết tắt `NS`)
- **Điều kiện mở khóa**: Đánh bại NPC `[7] Nghê San` (Lv.159)
- **Giá chiêu mộ (`priceChieu`)**: `50,000`
- **Thuộc tính gốc (`Dũng / Thống(Kỹ) / Trí`)**: `89 / 90 / 93`
- **Chỉ số nền tướng**:
  - Máu nền (`healthBase`): `900`
  - Công nền (`damageBase` — Vật / Phép / Mưu): `0 / 0 / 200`
  - Thủ nền (`defend` — Vật / Phép / Mưu): `200 / 500 / 100`
- **Binh chủng (`id = 116`)**: **Huyết Tế Tự** (`HT`) — *Tỉ lệ thành công cao, trị liệu trung bình, kiên định*
  - Hệ số binh chủng: Công `[0, 0, 40]` (`fixDamage = 100`), Thủ `[99, 96, 100]`, Lính `88`, Kiên định `100`, `pass_ = 860`
  - Chỉ số gốc binh chủng: Lính `143`, Công `[0, 0, 30]`, Thủ `[49, 57, 30]`
  - **Đòn đánh thường (`donDanh = 72`)**: Bản thân mất `15%` máu hiện tại, hồi máu cho **tất cả đồng minh** dựa trên công mưu và tăng `30%` sát thương trong `1` lượt.
  - **Kỹ năng (`KyNang = 0`)**: Không có kỹ năng nộ (`startEnergy = 0`, `maxEnergy = 0`).
  - **Nâng binh (4 bậc)**:
    1. `StBinh -10` | `Linh +5`
    2. `St_Hp_Lose -60` | `Linh +5`
    3. `KienDinh_Aoe +20` | `Linh +5`
    4. `StBinh +20` | `Buff_HpLose +100`

#### ⚡ Bộ Độ Căn (`nation = 3`, `id = 83`, viết tắt `BĐC`)
- **Điều kiện mở khóa**: Đánh bại NPC `[18] Bộ Độ Căn` (Lv.165)
- **Giá chiêu mộ (`priceChieu`)**: `100,000`
- **Thuộc tính gốc (`Dũng / Thống(Kỹ) / Trí`)**: `97 / 110 / 105`
- **Chỉ số nền tướng**:
  - Máu nền (`healthBase`): `1,000`
  - Công nền (`damageBase` — Vật / Phép / Mưu): `0 / 1,800 / 450`
  - Thủ nền (`defend` — Vật / Phép / Mưu): `300 / 750 / 150`
- **Binh chủng (`id = 117`)**: **Hỗn Nguyên Tế Sư** (`HN`) — *Tỉ lệ thành công cao, cơ động*
  - Hệ số binh chủng: Công `[0, 425, 320]` (`fixDamage = 100`), Thủ `[91, 94, 100]`, Lính `100`, Bạo kích `100`, Né tránh `250`, Chính xác `100`, `pass_ = 835`, `startEnergy = 0`, `maxEnergy = 100`
  - Chỉ số gốc binh chủng: Lính `148`, Công `[0, 55, 29]`, Thủ `[50, 61, 26]`
  - **Đòn đánh thường (`donDanh = 73`)**: Tấn công đơn mục tiêu (sát thương mưu lược), hồi sĩ khí (`value = 66.0`).
  - **Kỹ năng (`KyNang = 54` — Hỗn Nguyên Trảm)**: Tấn công đơn mục tiêu, sát thương chiến pháp cộng thêm công mưu lược, hồi `100` sĩ khí (`bonusDamage value = 2.0`, `numTurn = 2`).
  - **Nâng binh (4 bậc)**:
    1. `St +15`
    2. `NeTranh_Aoe +10` | `BaoKich +10`
    3. `Xuyen +10` | `ChinhXac +10`
    4. `St +30` | `StBao +30`