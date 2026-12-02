# 07. Cường hóa, Thôi luyện, Phân giải, Tẩy luyện & Ma lực

## Công thức Ma lực, Cường hóa & Thôi luyện
- **Ma lực (`ValueChange`)**: `MaLuc = abs(_maLuc)`, `MaLucThoiLuyen = MaLuc * 2 - 100`. Mỗi lần `ChangeMaLuc()`: `_maLuc += Random.Range(10, 21)`, wrap `>= 101` (`-200`) và `< -49` (`+100`); `CheckVuiXuan()` ánh xạ về `[80..100]`.
- **Chi phí cường hóa / giảm cấp**: `priceNang = info.priceBase * listB[level]`; `priceHa = (int)(info.priceBase * listB[level - 1] * 0.9)`.
- **Ngưỡng tối đa thôi luyện (`isMaxThoiLuyen(lvLo)`)**: `tl >= info.levelUse * (lvLo - 100)` (yêu cầu `levelUse > 3` và `MaLuc > 89 || CheckVuiXuan`).
- **Tinh thạch thôi luyện (`GetTinhThachThoiLuyen(lvLo)`)**: `(lvLo - 99) * 10 + ((lvLo - 99) * (lvLo - 100)) // 2`.
- **Chi phí Ma Lực VIP (`GetMLvip(ml)`)**: `0` nếu `ml == 100`; ngược lại `15 + (phamChat + 4) * (phamChat + 5) * (100 - ml) * (level + 1) // 250`.
- **Tỉ lệ Thiên phú (`rateThienPhu`)**: `60 - (tl % 10) * 5`.
- **Ghi chú server**: RNG thành công/thất bại khi cường hóa (`UserCode_Abc`) và thôi luyện (`UserCode_ThoiLuyen`) đều là stub `4` byte trên client → server quyết định.

## Tỉ lệ hoàn trả theo phẩm chất (`PercentReturn`)

| Phẩm chất | Tỉ lệ hoàn trả |
|---|---:|
| White | 0.15 (15%) |
| Green | 0.2 (20%) |
| Blue | 0.25 (25%) |
| Yellow | 0.35 (35%) |
| Red | 0.5 (50%) |
| Purple | 0.6 (60%) |
| Orange | 0.7 (70%) |

## Tinh thạch nhận được khi phân giải (`tinhThach`, nhân `numPiece / maxPiece`)

| Phẩm chất | Tinh thạch gốc |
|---|---:|
| Yellow | 10 |
| Red | 50 |
| Purple | 200 |
| Orange | 600 |
| Pink | 2,000 |
| Rank8 | 5,000 |

## 20 bậc nhảy `pointNangItem_tiers`

`[1, 2, 3, 4, 5, 5, 4, 4, 4, 4, 20, 30, 40, 50, 60, 70, 80, 90, 100, 120]`

## Bảng `pointNangItem_listB` (200 cấp cường hóa)

| Cấp (Level) | Điểm cộng dồn (`listB[level]`) | Cấp (Level) | Điểm cộng dồn (`listB[level]`) |
|---:|---:|---:|---:|
| 0 | 1 | 100 | 380 |
| 1 | 2 | 101 | 400 |
| 2 | 3 | 102 | 420 |
| 3 | 4 | 103 | 440 |
| 4 | 5 | 104 | 460 |
| 5 | 6 | 105 | 480 |
| 6 | 7 | 106 | 500 |
| 7 | 8 | 107 | 520 |
| 8 | 9 | 108 | 540 |
| 9 | 10 | 109 | 560 |
| 10 | 12 | 110 | 590 |
| 11 | 14 | 111 | 620 |
| 12 | 16 | 112 | 650 |
| 13 | 18 | 113 | 680 |
| 14 | 20 | 114 | 710 |
| 15 | 22 | 115 | 740 |
| 16 | 24 | 116 | 770 |
| 17 | 26 | 117 | 800 |
| 18 | 28 | 118 | 830 |
| 19 | 30 | 119 | 860 |
| 20 | 33 | 120 | 900 |
| 21 | 36 | 121 | 940 |
| 22 | 39 | 122 | 980 |
| 23 | 42 | 123 | 1,020 |
| 24 | 45 | 124 | 1,060 |
| 25 | 48 | 125 | 1,100 |
| 26 | 51 | 126 | 1,140 |
| 27 | 54 | 127 | 1,180 |
| 28 | 57 | 128 | 1,220 |
| 29 | 60 | 129 | 1,260 |
| 30 | 64 | 130 | 1,310 |
| 31 | 68 | 131 | 1,360 |
| 32 | 72 | 132 | 1,410 |
| 33 | 76 | 133 | 1,460 |
| 34 | 80 | 134 | 1,510 |
| 35 | 84 | 135 | 1,560 |
| 36 | 88 | 136 | 1,610 |
| 37 | 92 | 137 | 1,660 |
| 38 | 96 | 138 | 1,710 |
| 39 | 100 | 139 | 1,760 |
| 40 | 105 | 140 | 1,820 |
| 41 | 110 | 141 | 1,880 |
| 42 | 115 | 142 | 1,940 |
| 43 | 120 | 143 | 2,000 |
| 44 | 125 | 144 | 2,060 |
| 45 | 130 | 145 | 2,120 |
| 46 | 135 | 146 | 2,180 |
| 47 | 140 | 147 | 2,240 |
| 48 | 145 | 148 | 2,300 |
| 49 | 150 | 149 | 2,360 |
| 50 | 155 | 150 | 2,430 |
| 51 | 160 | 151 | 2,500 |
| 52 | 165 | 152 | 2,570 |
| 53 | 170 | 153 | 2,640 |
| 54 | 175 | 154 | 2,710 |
| 55 | 180 | 155 | 2,780 |
| 56 | 185 | 156 | 2,850 |
| 57 | 190 | 157 | 2,920 |
| 58 | 195 | 158 | 2,990 |
| 59 | 200 | 159 | 3,060 |
| 60 | 204 | 160 | 3,140 |
| 61 | 208 | 161 | 3,220 |
| 62 | 212 | 162 | 3,300 |
| 63 | 216 | 163 | 3,380 |
| 64 | 220 | 164 | 3,460 |
| 65 | 224 | 165 | 3,540 |
| 66 | 228 | 166 | 3,620 |
| 67 | 232 | 167 | 3,700 |
| 68 | 236 | 168 | 3,780 |
| 69 | 240 | 169 | 3,860 |
| 70 | 244 | 170 | 3,950 |
| 71 | 248 | 171 | 4,040 |
| 72 | 252 | 172 | 4,130 |
| 73 | 256 | 173 | 4,220 |
| 74 | 260 | 174 | 4,310 |
| 75 | 264 | 175 | 4,400 |
| 76 | 268 | 176 | 4,490 |
| 77 | 272 | 177 | 4,580 |
| 78 | 276 | 178 | 4,670 |
| 79 | 280 | 179 | 4,760 |
| 80 | 284 | 180 | 4,860 |
| 81 | 288 | 181 | 4,960 |
| 82 | 292 | 182 | 5,060 |
| 83 | 296 | 183 | 5,160 |
| 84 | 300 | 184 | 5,260 |
| 85 | 304 | 185 | 5,360 |
| 86 | 308 | 186 | 5,460 |
| 87 | 312 | 187 | 5,560 |
| 88 | 316 | 188 | 5,660 |
| 89 | 320 | 189 | 5,760 |
| 90 | 324 | 190 | 5,880 |
| 91 | 328 | 191 | 6,000 |
| 92 | 332 | 192 | 6,120 |
| 93 | 336 | 193 | 6,240 |
| 94 | 340 | 194 | 6,360 |
| 95 | 344 | 195 | 6,480 |
| 96 | 348 | 196 | 6,600 |
| 97 | 352 | 197 | 6,720 |
| 98 | 356 | 198 | 6,840 |
| 99 | 360 | 199 | 6,960 |

## Cơ chế, Chi phí & Công thức Tẩy luyện

Nguồn: `OtherData`, `DataTayLuyen$$GetValue` (`0x13c3d6c`), `OtherData$$GetStringInfoTayLuyen` (`0x171f9ac`), `TayLuyenManager` (`0x13bcfe8`, `0x13bdeac`, `0x13c1918`) & `PlayerNew$$UserCode_TayLuyen*` (`libil2cpp.so`).

- **Hằng số `OtherData` (`listDataTayLuyen` gồm `34` chỉ số, index `0..33`)**:
  - `xuTayLuyen = 100` Xu, `xuTayLuyenCao = 500` Xu.
  - `numTayLuyen = 25`, `numTayLuyenCao = 100`.
- **Chi phí Xu thực tế theo loại trang bị (`TayLuyenManager`)**:
  - **Ấn (`type == 4`) — Tẩy luyện thường (`TayLuyenOK`)**: **`100 Xu`** (không khóa dòng) hoặc **`300 Xu`** (`xuTayLuyen * 3` khi bật khóa/toggle).
  - **Ấn (`type == 4`) — Tẩy luyện cao (`TayLuyenCaoOK`)**: **`500 Xu`** (không khóa) hoặc **`1,500 Xu`** (`xuTayLuyenCao * 3` khi bật khóa).
  - **Trang bị khác (`type != 4`) — Tẩy luyện / Hấp thụ (`ClickHapThu`, `TayLuyenOK`, `TayLuyenCaoOK`)**:
    - Hấp thụ / Tẩy thường: **`numHT * 6 + 6` Xu** (tăng `6` Xu mỗi lượt `OtherPlayerInfo.numHT`: `6, 12, 18, ...`).
    - Hấp thụ cao / Tẩy cao: **`numHT * 30 + 30` Xu** (nút Hấp thụ cao hiển thị `30, 60, 90, ...` Xu) hoặc kiểm tra `500 / 1,500 Xu` qua `TayLuyenCaoOK`.
- **Công thức giá trị dòng tẩy (`DataTayLuyen$$GetValue(valueTayLuyen)`)**:
  - `val = (startValue + scaleValue * (valueTayLuyen + 1)) / 10000.0`
  - **Hiển thị (`OtherData$$GetStringInfoTayLuyen(index, value)`)**:
    - Với `index <= 29` (`0..29`): hiển thị dạng phần trăm `val * 100.0` (tức `(startValue + scaleValue * (value + 1)) / 100`%).
    - Với `index > 29` (`30..33`: *Nộ đầu*, *Dũng*, *Kỹ*, *Trí*): hiển thị số nguyên `(int)(val * 100.0 + 0.2)`.
- **Trạng thái RNG server (`UserCode_TayLuyen`)**:
  - Cả hai hàm RPC `PlayerNew$$UserCode_TayLuyen__String__String__Int32__Int32` (`0x172a3b4`, `ret` 4 byte) và `PlayerNew$$UserCode_TayLuyen__String__String__Boolean__Int32__Int32` (`0x173b118`, stub kiểm tra username rồi `ret`) đều bị strip khỏi APK client.
  - Vì vậy, **xác suất ra từng chỉ số (`0..33`) và xác suất nhảy bậc `valueTayLuyen` (kể cả ngưỡng sử dụng `numTayLuyen = 25` / `numTayLuyenCao = 100`) được xử lý hoàn toàn trên server (`#if UNITY_SERVER`)** và không nằm trong dữ liệu client.

## Cơ chế & Công thức Hấp thụ trang bị tăng lính (`PlayerItem.ht`)

Nguồn: `level0` UI (`Text note hap thu`, `Bt hap thu`), `PlayerItem$$get_health` (`0x17d5538`), `PlayerItem$$GetHealth` (`0x17d7188`), `PlayerItem$$get_getTextHealth` (`0x17d5d50`), `ItemNewInfo$$GetHealth` (`0x133d544`), `PlayerCharacter$$MaxHealth` (`0x17cff94`) & `TayLuyenManager` (`libil2cpp.so`).

### 1. Cách hoạt động (dễ hiểu)
- **Mở khóa**: Mở ở **cấp 100**.
- **Cách thực hiện**: Chọn **1 trang bị chính** (cần tăng lính) và **1 nguyên liệu phôi** (đồ chưa khóa `isLock == false`, đang ở túi và chưa cường hóa `level == 0`).
- **Kết quả**: Khi bấm hấp thụ, **nguyên liệu sẽ mất đi**. Nếu thành công, trang bị chính được cộng thêm điểm hấp thụ `ht` (hiển thị tăng lính theo `%`, cứ **`10` điểm `ht` = `+1%` lính**).

### 2. So sánh 2 lựa chọn Hấp thụ & Tỉ lệ thành công

| Lựa chọn | Tỉ lệ thành công | Chi phí hiển thị trên nút (`ClickHapThu`) | Kiểm tra điều kiện Xu trên client | Ghi chú |
|---|---|---|---|---|
| **Hấp thụ thường** | **Có tỉ lệ thất bại** *(server quyết định, không lưu `%` cố định ở client)* | `numHT × 6 + 6` Xu (`6, 12, 18, ...` Xu) | `numHT × 6 + 6` Xu | Tăng `+6` Xu mỗi lượt (`OtherPlayerInfo.numHT`) |
| **Hấp thụ cao** | **`100%` (Chắc chắn thành công)** | `numHT × 30 + 30` Xu (`30, 60, 90, ...` Xu) | `500 Xu` *(trong `TayLuyenCaoOK`)* | UI game ghi rõ *"Hấp thụ cao chắc chắn thành công"*; code client check `xuTayLuyenCao = 500`, server xử lý trừ thực tế |

### 3. Công thức tính Lính nhận được từ Hấp thụ (`ht`)
- **Với 6 loại trang bị `0..5`** (*Vũ Khí, Ngựa, Sách, Giáp, Phi Phong, Mũ* — đều có `healthBase = 4`):
  - `Lính trang bị = floor(4 * (cấp cường hóa + 1) * (1 + ht / 1000))`
  - *Ví dụ dễ hiểu*: Một món đồ cấp `100` (`level = 99`) chưa hấp thụ cho `4 × 100 = 400` Lính. Nếu hấp thụ đạt `ht = 500` (`+50%`), món đó tăng thành `400 × 1.5 = 600` Lính (`+200` Lính thêm).
  - *Ngoại lệ binh chủng (`hieugiac5 != 0`)*: Với Vũ Khí (`0`), Ngựa (`1`), Sách (`2`), `PlayerItem$$GetHealth` cộng thêm `value` (`valueBase + level × valueByLevel + tl`) vào tổng Lính trang bị.
- **Với Ấn (`type == 6`)** *(có `healthBase = 0`)*:
  - `Lính Ấn = floor((valueBase + cấp cường hóa * valueByLevel + thôi luyện) * (1 + ht / 1000))`
  - Trên giao diện Ấn (`get_getTextHealth`), phần hấp thụ hiển thị trực tiếp là **`(ht / 10.0)%`** (ví dụ `ht = 250` hiện `25%`).
- **Gộp vào tổng Lính của tướng (`PlayerCharacter$$MaxHealth`)**:
  - Tổng `GetHealth` của toàn bộ đồ + Linh Thú Ấn (`floor(valueLt × (max(lvNgũLinh - 4, 0) + 10) / 10)`) được cộng chung với Lính nền tướng/binh chủng, Kỹ năng, Thần thú, Mệnh tinh (`MenhTinhC$$GetValue(6)`), Sở nghiên cứu (`GetLinhSnc`), rồi tất cả nhân thêm `% Lính` tổng (*Tẩy luyện #23 + Binh chủng + Công trình + Thiên phú 2 Linh thú Ấn*).
- **Dữ liệu nằm trên server (`UserCode_HapThu`)**:
  - `PlayerNew$$UserCode_HapThu__String__Int32__Int32__Int32` (`0x1751360`) trên client là stub rỗng (`#if UNITY_SERVER`). Vì vậy **tỉ lệ `%` cụ thể của Hấp thụ thường** và **mức `ht` tăng thêm mỗi lần thành công** được tính trên server, không nằm trong APK client.
  - Ngoài `ht`, client còn có `hieuQuaBase` (`White=2, Green=5, Blue=10, Yellow=20, Red=50, Purple=100`), `hieuQua = level × hieuQuaBase` và `tienDo = (ht × 100) / (level + 1)`.

## Bảng `listDataTayLuyen` (34 chỉ số)

| # | Tên dòng | `startValue` | `scaleValue` | Bậc 0 (`value=0`) | Mỗi `+1` bậc |
|---:|---|---:|---:|---:|---:|
| 0 | Công vật | 0 | 50 | 0.5% | +0.5% |
| 1 | Công phép | 0 | 50 | 0.5% | +0.5% |
| 2 | Công mưu | 0 | 50 | 0.5% | +0.5% |
| 3 | Thủ vật | 50 | 100 | 1.5% | +1.0% |
| 4 | Thủ phép | 50 | 100 | 1.5% | +1.0% |
| 5 | Thủ mưu | 50 | 100 | 1.5% | +1.0% |
| 6 | Chính xác | 50 | 100 | 1.5% | +1.0% |
| 7 | Né tránh | 0 | 100 | 1.0% | +1.0% |
| 8 | Bạo kích | 0 | 100 | 1.0% | +1.0% |
| 9 | Bền bỉ | 150 | 200 | 3.5% | +2.0% |
| 10 | Phản kích | 50 | 100 | 1.5% | +1.0% |
| 11 | Chống đỡ | 0 | 100 | 1.0% | +1.0% |
| 12 | Khống chế | 100 | 150 | 2.5% | +1.5% |
| 13 | Kiên định | 150 | 200 | 3.5% | +2.0% |
| 14 | Minh mẫn | 100 | 100 | 2.0% | +1.0% |
| 15 | Túc trí | 100 | 150 | 2.5% | +1.5% |
| 16 | Xuyên giáp | 0 | 100 | 1.0% | +1.0% |
| 17 | Xuyên phép | 0 | 100 | 1.0% | +1.0% |
| 18 | Xuyên Mưu | 0 | 100 | 1.0% | +1.0% |
| 19 | Hút máu | 0 | 100 | 1.0% | +1.0% |
| 20 | Hồi máu | 0 | 150 | 1.5% | +1.5% |
| 21 | Hồi phục | 0 | 100 | 1.0% | +1.0% |
| 22 | Tăng nộ | 0 | 200 | 2.0% | +2.0% |
| 23 | Lính | 0 | 50 | 0.5% | +0.5% |
| 24 | Miễn s.t | 0 | 100 | 1.0% | +1.0% |
| 25 | Giảm s.t | 0 | 150 | 1.5% | +1.5% |
| 26 | Tăng s.t | 0 | 100 | 1.0% | +1.0% |
| 27 | Phòng thủ | 100 | 50 | 1.5% | +0.5% |
| 28 | Công binh | 0 | 100 | 1.0% | +1.0% |
| 29 | Thủ binh | 0 | 150 | 1.5% | +1.5% |
| 30 | Nộ đầu | 0 | 250 | 2 (`2.5`) | +2.5 (làm tròn xuống) |
| 31 | Dũng | 50 | 50 | 1 (`1.0`) | +0.5 (làm tròn xuống) |
| 32 | Kỹ | 50 | 50 | 1 (`1.0`) | +0.5 (làm tròn xuống) |
| 33 | Trí | 50 | 50 | 1 (`1.0`) | +0.5 (làm tròn xuống) |
