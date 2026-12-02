# 11. Tỉ lệ & Dữ liệu Ủy Phái

Nguồn: `DataManager.dataUyPhai`, `DataManager.listDataLt`, `OtherData.listCapLinhThu`, `OtherData.listPointLinhThu`, `UyPhaiUnit` (`dump.cs`), `UyPhaiManager`, `ListPointLinhThu` & `DataManager$$GetPriceXoaDongBang` (`libil2cpp.so`).

## Tổng quan cơ chế & Công thức
- **2 nhánh Ủy Phái**:
  - `dataUyPhai[0]` (`k = 0`): **Ngựa** (`TypeItem = 1`), gồm 5 bậc: *Sơ Cấp → Hạ Cấp → Trung Cấp → Bá Lạc → Bật Mã Ôn*.
  - `dataUyPhai[1]` (`k = 1`): **Phi Phong** (`TypeItem = 4`), gồm 5 bậc: *Sơ Cấp → Hạ Cấp → Trung Cấp → Cơ Vân → Chức Nữ*.
- **Chi phí Xu thực tế (`UyPhaiUnit.PriceXu`)**: `PriceXu = (priceXu * 3) // 2` (`1.5x` giá gốc `priceXu`).
- **Chi phí xóa đóng băng (`DataManager$$GetPriceXoaDongBang(time)`)**: `floor(time / 60) * 2 + 3` Xu (với `time` là số giây đóng băng còn lại).
- **Cơ chế & Tỉ lệ nhận Linh Thú (`UyPhaiUnit$$GetItem(k, lv) @ 0x17125dc`)**:
  - **Điều kiện cấp (`lv >= 99`, `0x63`)**: Nếu cấp nhân vật `lv >= 99`, hàm kiểm tra `UnityEngine.Random.value < linhthu.percent` **trước** khi roll `listItem`.
    - Nếu trúng: trả về **Linh Thú** (`TypeItem = 1` Ngựa hoặc `4` Phi Phong, `phamChat = linhthu.phamChat`, `id = -1`, `num = linhthu.num`).
    - Nếu `lv < 99` hoặc không trúng Linh Thú: mới roll tích lũy trong `listItem` theo `percent`.
  - **Tỉ lệ thực tế khi `lv >= 99`**:
    - Nhánh **Ngựa**: *Sơ Cấp / Hạ Cấp / Trung Cấp* = **`0%`**; ***Bá Lạc*** = **`10.0%`** (Vàng); ***Bật Mã Ôn*** = **`10.0%`** (Đỏ). Tỉ lệ rơi thực tế của mọi món trong `listItem` ở 2 bậc này bị nhân với **`0.90`** (`90%`).
    - Nhánh **Phi Phong**: *Sơ Cấp / Hạ Cấp / Trung Cấp* = **`0%`**; ***Cơ Vân*** = **`12.5%`** (Vàng); ***Chức Nữ*** = **`12.5%`** (Đỏ). Tỉ lệ rơi thực tế của mọi món trong `listItem` ở 2 bậc này bị nhân với **`0.875`** (`87.5%`).
  - Trong `listItem`: `num = 1` là trang bị nguyên, `num > 1` là số lượng **mảnh**.
- **Ghi chú server**: `PlayerNew$$UserCode_UyPhai` (`0x17549dc`) trên APK client là stub `ret` rỗng; tuy nhiên logic `UyPhaiUnit$$GetItem` được biên dịch chung trong `libil2cpp.so`, còn lượt roll thực tế khi nhấn Ủy Phái do server thực thi và trả kết quả về `UyPhaiManager$$UyPhaiCb`.

## Tỉ lệ & Dữ liệu Linh Thú (`listDataLt` & `listPointLinhThu`)

### Bảng tỉ lệ nhận Linh Thú khi Ủy Phái (`lv >= 99`)

| Nhánh | Bậc NPC | Điều kiện cấp | Xác suất Linh Thú | Phẩm chất nhận | SL (`num`) | Tỉ lệ phần `listItem` còn lại | Hệ số nhân mỗi món `listItem` |
|---|---|---:|---:|---|---:|---:|---:|
| Ngựa | 0–2 (*Sơ / Hạ / Trung Cấp*) | Mọi cấp | 0.00% | — | — | 100.00% | × 1.000 |
| Ngựa | 3 (*Bá Lạc*) | `lv >= 99` | **10.00%** | Yellow (Vàng, `pc=3`) | 1 | 90.00% | × 0.900 |
| Ngựa | 4 (*Bật Mã Ôn*) | `lv >= 99` | **10.00%** | Red (Đỏ, `pc=4`) | 1 | 90.00% | × 0.900 |
| Phi Phong | 0–2 (*Sơ / Hạ / Trung Cấp*) | Mọi cấp | 0.00% | — | — | 100.00% | × 1.000 |
| Phi Phong | 3 (*Cơ Vân*) | `lv >= 99` | **12.50%** | Yellow (Vàng, `pc=3`) | 1 | 87.50% | × 0.875 |
| Phi Phong | 4 (*Chức Nữ*) | `lv >= 99` | **12.50%** | Red (Đỏ, `pc=4`) | 1 | 87.50% | × 0.875 |

### Chỉ số gốc Linh Thú (`DataManager.listDataLt`, `id = 0`)

Ủy Phái chỉ rơi trực tiếp Linh Thú **Ngựa (`type=1`)** và **Phi Phong (`type=4`)** phẩm chất **Yellow (`pc=3`)** / **Red (`pc=4`)**; bảng dưới đây thống kê đầy đủ `valBase` của cả 7 loại trang bị và 4 bậc phẩm chất trong `DataManager.listDataLt` (`valByLevel = 0`, `levelUse = 0`):

| `type` | Loại trang bị | Yellow (`pc=3`) | Red (`pc=4`) | Purple (`pc=5`) | Orange (`pc=6`) |
|---:|---|---:|---:|---:|---:|
| 0 | VũKhí | 180 | 220 | 250 | 300 |
| 1 | **Ngựa** *(Ủy Phái)* | **350** | **420** | 500 | 600 |
| 2 | Sách | 90 | 100 | 120 | 140 |
| 3 | Giáp | 120 | 140 | 180 | 240 |
| 4 | **PhiPhong** *(Ủy Phái)* | **300** | **340** | 430 | 550 |
| 5 | Mũ | 65 | 75 | 95 | 120 |
| 6 | Ấn | 400 | 500 | 600 | 800 |

### Điểm tăng Linh Thú theo 8 cảnh giới (`listPointLinhThu` & `listCapLinhThu`)
- **Công thức điểm cộng theo cấp (`ListPointLinhThu$$GetValue(type, cap) @ 0x13af594`)**: cộng dồn `listPointLinhThu[type][floor(i / 5)]` với `i = 0 .. cap - 1`, sau đó chia `5`.
- **Công thức Thiên Phú 1 (`ListPointLinhThu$$GetValueThienPhu1(type, rank, level) @ 0x13af95c`)**: `(listPointLinhThu[type][rank] * level) // 10`.

| `type` | Loại | Dũng võ (`500`) | Băng tâm (`2,000`) | Linh động (`5,000`) | Hóa thần (`10,000`) | Phá không (`20,000`) | Quy hư (`50,000`) | U minh (`200,000`) | Tiên giới (`500,000`) |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | VũKhí | 100 | 130 | 160 | 190 | 220 | 250 | 280 | 360 |
| 1 | **Ngựa** | **250** | **300** | **350** | **400** | **450** | **500** | **550** | **650** |
| 2 | Sách | 60 | 75 | 90 | 105 | 120 | 135 | 150 | 180 |
| 3 | Giáp | 80 | 100 | 120 | 140 | 160 | 180 | 200 | 240 |
| 4 | **PhiPhong** | **200** | **240** | **280** | **320** | **360** | **400** | **440** | **520** |
| 5 | Mũ | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 120 |
| 6 | Ấn | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 900 |

## Bảng tổng hợp 10 bậc Ủy Phái

| Nhánh | Bậc | Tên NPC | Giá Bạc (`price`) | `priceXu` gốc | `PriceXu` kiểm tra (`x1.5`) | `percentUp` (lên bậc) | `priceNhanLai` | Linh Thú (`lv >= 99`) | Ghi chú |
|---|---:|---|---:|---:|---:|---:|---:|---|---|
| Ngựa | 0 | Sơ Cấp | 8,000 | 80 | 120 | 55% (0.55) | 30 | 0% | Có cơ hội xuất hiện ủy phái Hạ Cấp |
| Ngựa | 1 | Hạ Cấp | 10,000 | 100 | 150 | 45% (0.45) | 100 | 0% | Có cơ hội xuất hiện ủy phái Trung Cấp |
| Ngựa | 2 | Trung Cấp | 25,000 | 300 | 450 | 35% (0.35) | 300 | 0% | Có cơ hội xuất hiện ủy phái Bá Lạc |
| Ngựa | 3 | Bá Lạc | 40,000 | 500 | 750 | 25% (0.25) | 1,000 | Yellow (`id=0`, SL=1, XS=10.0%) | Có cơ hội xuất hiện ủy phái bật mã ôn |
| Ngựa | 4 | Bật Mã Ôn | 80,000 | 1,000 | 1,500 | 0% (0.0) | 3,000 | Red (`id=0`, SL=1, XS=10.0%) | Có cơ hội nhận ngựa cam |
| Phi Phong | 0 | Sơ Cấp | 10,000 | 100 | 150 | 55% (0.55) | 30 | 0% | Có cơ hội xuất hiện ủy phái Hạ Cấp |
| Phi Phong | 1 | Hạ Cấp | 12,000 | 120 | 180 | 45% (0.45) | 100 | 0% | Có cơ hội xuất hiện ủy phái Trung Cấp |
| Phi Phong | 2 | Trung Cấp | 30,000 | 360 | 540 | 35% (0.35) | 300 | 0% | Có cơ hội xuất hiện ủy phái Cơ Vân |
| Phi Phong | 3 | Cơ Vân | 50,000 | 720 | 1,080 | 25% (0.25) | 1,000 | Yellow (`id=0`, SL=1, XS=12.5%) | Có cơ hội xuất hiện ủy phái Chức Nữ |
| Phi Phong | 4 | Chức Nữ | 100,000 | 1,200 | 1,800 | 0% (0.0) | 3,000 | Red (`id=0`, SL=1, XS=12.5%) | Có cơ hội nhận phi phong cam |

## Chi tiết tỉ lệ vật phẩm — Nhánh Ngựa (`dataUyPhai[0]`)

### [0.0] Sơ Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Bạch long câu | White (Trắng) | 5 | 1 | Trang bị | 0.25 | 25.00% |
| 2 | Lý phi sa | Green (Lục) | 0 | 1 | Trang bị | 0.2 | 20.00% |
| 3 | Ô vân đạp tuyết | Green (Lục) | 1 | 1 | Trang bị | 0.2 | 20.00% |
| 4 | Ô Truy | Green (Lục) | 2 | 1 | Trang bị | 0.2 | 20.00% |
| 5 | Hiệp dực | Blue (Lam) | 0 | 1 | Trang bị | 0.05 | 5.00% |
| 6 | Đằng vụ | Blue (Lam) | 1 | 1 | Trang bị | 0.05 | 5.00% |
| 7 | Hiệp dực | Blue (Lam) | 0 | 2 | Mảnh (x2) | 0.025 | 2.50% |
| 8 | Đằng vụ | Blue (Lam) | 1 | 2 | Mảnh (x2) | 0.025 | 2.50% |

### [0.1] Hạ Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Dạ chiếu ngọc | Green (Lục) | 3 | 1 | Trang bị | 0.25 | 25.00% |
| 2 | Hội ảnh | Green (Lục) | 4 | 1 | Trang bị | 0.2 | 20.00% |
| 3 | Hiệp dực | Blue (Lam) | 0 | 2 | Mảnh (x2) | 0.15 | 15.00% |
| 4 | Siêu quang | Blue (Lam) | 2 | 2 | Mảnh (x2) | 0.15 | 15.00% |
| 5 | Du huy | Blue (Lam) | 3 | 2 | Mảnh (x2) | 0.1 | 10.00% |
| 6 | Đổng tước | Yellow (Vàng) | 0 | 1 | Trang bị | 0.04 | 4.00% |
| 7 | Phi phiên | Yellow (Vàng) | 1 | 1 | Trang bị | 0.06 | 6.00% |
| 8 | Tái long tước | Red (Đỏ) | 0 | 1 | Trang bị | 0.015 | 1.50% |
| 9 | Bộ cảnh | Red (Đỏ) | 1 | 1 | Trang bị | 0.015 | 1.50% |
| 10 | Đổng tước | Yellow (Vàng) | 0 | 5 | Mảnh (x5) | 0.01 | 1.00% |
| 11 | Phi phiên | Yellow (Vàng) | 1 | 5 | Mảnh (x5) | 0.01 | 1.00% |

### [0.2] Trung Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Hội ảnh | Green (Lục) | 4 | 1 | Trang bị | 0.3 | 30.00% |
| 2 | Bạch tuyết | Green (Lục) | 5 | 1 | Trang bị | 0.2 | 20.00% |
| 3 | Du huy | Blue (Lam) | 3 | 2 | Mảnh (x2) | 0.15 | 15.00% |
| 4 | Mãnh hổ | Blue (Lam) | 4 | 2 | Mảnh (x2) | 0.16 | 16.00% |
| 5 | Truy điện | Yellow (Vàng) | 2 | 5 | Mảnh (x5) | 0.05 | 5.00% |
| 6 | Niếp ảnh | Yellow (Vàng) | 3 | 5 | Mảnh (x5) | 0.05 | 5.00% |
| 7 | Tái long tước | Red (Đỏ) | 0 | 10 | Mảnh (x10) | 0.005 | 0.50% |
| 8 | Bộ cảnh | Red (Đỏ) | 1 | 10 | Mảnh (x10) | 0.005 | 0.50% |
| 9 | Tuyệt ảnh | Red (Đỏ) | 2 | 1 | Trang bị | 0.04 | 4.00% |
| 10 | Trảo hoàng phi điện | Red (Đỏ) | 3 | 1 | Trang bị | 0.04 | 4.00% |

### [0.3] Bá Lạc (Tổng `listItem` = `100.00%` khi `lv < 99`, `90.00%` + `10.00%` Linh Thú khi `lv >= 99`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm (`lv < 99`) | XS thực tế (`lv >= 99`) |
|---:|---|---|---:|---:|---|---:|---:|---:|
| ★ | **Linh Thú Ngựa** | Yellow (Vàng) | -1 | 1 | Linh Thú | 0.1 *(roll trước)* | 0.00% | **10.00%** |
| 1 | Việt ảnh | Green (Lục) | 6 | 1 | Trang bị | 0.15 | 15.00% | 13.50% |
| 2 | Bôn tiêu | Blue (Lam) | 5 | 2 | Mảnh (x2) | 0.15 | 15.00% | 13.50% |
| 3 | Phiên vũ | Blue (Lam) | 6 | 2 | Mảnh (x2) | 0.2 | 20.00% | 18.00% |
| 4 | Bạch thố | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.15 | 15.00% | 13.50% |
| 5 | Truy phong | Yellow (Vàng) | 5 | 5 | Mảnh (x5) | 0.15 | 15.00% | 13.50% |
| 6 | Đích lô | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.05 | 5.00% | 4.50% |
| 7 | Xích thố | Red (Đỏ) | 5 | 10 | Mảnh (x10) | 0.05 | 5.00% | 4.50% |
| 8 | Kỳ lân | Purple (Tím) | 0 | 1 | Trang bị | 0.1 | 10.00% | 9.00% |

### [0.4] Bật Mã Ôn (Tổng `listItem` = `100.00%` khi `lv < 99`, `90.00%` + `10.00%` Linh Thú khi `lv >= 99`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm (`lv < 99`) | XS thực tế (`lv >= 99`) |
|---:|---|---|---:|---:|---|---:|---:|---:|
| ★ | **Linh Thú Ngựa** | Red (Đỏ) | -1 | 1 | Linh Thú | 0.1 *(roll trước)* | 0.00% | **10.00%** |
| 1 | Hải trĩ | Orange (Cam) | 0 | 1 | Trang bị | 0.05 | 5.00% | 4.50% |
| 2 | Kỳ lân | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.003 | 0.30% | 0.27% |
| 3 | Kỳ lân | Purple (Tím) | 0 | 1 | Trang bị | 0.196 | 19.60% | 17.64% |
| 4 | Xích thố | Red (Đỏ) | 5 | 10 | Mảnh (x10) | 0.194 | 19.40% | 17.46% |
| 5 | Truy phong | Yellow (Vàng) | 5 | 5 | Mảnh (x5) | 0.21 | 21.00% | 18.90% |
| 6 | Đích lô | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.14 | 14.00% | 12.60% |
| 7 | Item(t=1, pc=3, id=6) | Yellow (Vàng) | 6 | 5 | Mảnh (x5) | 0.205 | 20.50% | 18.45% |
| 8 | Item(t=1, pc=5, id=2) | Purple (Tím) | 2 | 20 | Mảnh (x20) | 0.002 | 0.20% | 0.18% |


## Chi tiết tỉ lệ vật phẩm — Nhánh Phi Phong (`dataUyPhai[1]`)

### [1.0] Sơ Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Cầm giảo thố | Green (Lục) | 0 | 1 | Trang bị | 0.3 | 30.00% |
| 2 | Cầm sài lang | Green (Lục) | 1 | 1 | Trang bị | 0.25 | 25.00% |
| 3 | Cầm báo đan | Green (Lục) | 2 | 1 | Trang bị | 0.2 | 20.00% |
| 4 | Bì sài lang | Blue (Lam) | 0 | 1 | Trang bị | 0.1 | 10.00% |
| 5 | Bì báo đan | Blue (Lam) | 1 | 1 | Trang bị | 0.05 | 5.00% |
| 6 | Bì hổ vằn | Blue (Lam) | 2 | 1 | Trang bị | 0.05 | 5.00% |
| 7 | Bì sài lang | Blue (Lam) | 0 | 2 | Mảnh (x2) | 0.03 | 3.00% |
| 8 | Bì báo đan | Blue (Lam) | 1 | 2 | Mảnh (x2) | 0.02 | 2.00% |

### [1.1] Hạ Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Cẩm hổ vằn | Green (Lục) | 3 | 1 | Trang bị | 0.25 | 25.00% |
| 2 | Cẩm phượng tường | Green (Lục) | 4 | 1 | Trang bị | 0.2 | 20.00% |
| 3 | Bì báo đan | Blue (Lam) | 1 | 1 | Trang bị | 0.15 | 15.00% |
| 4 | Bì hổ vằn | Blue (Lam) | 2 | 1 | Trang bị | 0.1 | 10.00% |
| 5 | Bì báo đan | Blue (Lam) | 1 | 2 | Mảnh (x2) | 0.1 | 10.00% |
| 6 | Bì hổ vằn | Blue (Lam) | 2 | 2 | Mảnh (x2) | 0.05 | 5.00% |
| 7 | Kim ti hổ vằn | Yellow (Vàng) | 0 | 1 | Trang bị | 0.05 | 5.00% |
| 8 | Kim ti phượng tường | Yellow (Vàng) | 1 | 1 | Trang bị | 0.05 | 5.00% |
| 9 | Thủy lam mộng huyền | Red (Đỏ) | 1 | 1 | Trang bị | 0.045 | 4.50% |
| 10 | Kim ti phượng tường | Yellow (Vàng) | 1 | 5 | Mảnh (x5) | 0.005 | 0.50% |

### [1.2] Trung Cấp (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Cẩm phượng tường | Green (Lục) | 4 | 1 | Trang bị | 0.2 | 20.00% |
| 2 | Bì phượng tường | Blue (Lam) | 3 | 2 | Mảnh (x2) | 0.2 | 20.00% |
| 3 | Kim ti long phi | Yellow (Vàng) | 2 | 1 | Trang bị | 0.2 | 20.00% |
| 4 | Kim ti kỳ lân | Yellow (Vàng) | 3 | 1 | Trang bị | 0.206 | 20.60% |
| 5 | Kim ti long phi | Yellow (Vàng) | 2 | 5 | Mảnh (x5) | 0.05 | 5.00% |
| 6 | Kim ti kỳ lân | Yellow (Vàng) | 3 | 5 | Mảnh (x5) | 0.05 | 5.00% |
| 7 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 1 | Trang bị | 0.045 | 4.50% |
| 8 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 10 | Mảnh (x10) | 0.002 | 0.20% |
| 9 | Phượng vũ long | Red (Đỏ) | 3 | 1 | Trang bị | 0.045 | 4.50% |
| 10 | Phượng vũ long | Red (Đỏ) | 3 | 10 | Mảnh (x10) | 0.002 | 0.20% |

### [1.3] Cơ Vân (Tổng `listItem` = `100.00%` khi `lv < 99`, `87.50%` + `12.50%` Linh Thú khi `lv >= 99`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm (`lv < 99`) | XS thực tế (`lv >= 99`) |
|---:|---|---|---:|---:|---|---:|---:|---:|
| ★ | **Linh Thú Phi Phong** | Yellow (Vàng) | -1 | 1 | Linh Thú | 0.125 *(roll trước)* | 0.00% | **12.50%** |
| 1 | Bì kỳ lân | Blue (Lam) | 5 | 2 | Mảnh (x2) | 0.2 | 20.00% | 17.50% |
| 2 | Kim ti kỳ lân | Yellow (Vàng) | 3 | 5 | Mảnh (x5) | 0.33 | 33.00% | 28.875% |
| 3 | Kim ti diệu dương | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.3 | 30.00% | 26.25% |
| 4 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 10 | Mảnh (x10) | 0.01 | 1.00% | 0.875% |
| 5 | Phượng vũ long | Red (Đỏ) | 3 | 10 | Mảnh (x10) | 0.01 | 1.00% | 0.875% |
| 6 | Điệp vũ ô dương | Purple (Tím) | 0 | 1 | Trang bị | 0.149 | 14.90% | 13.0375% |
| 7 | Điệp vũ ô dương | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.001 | 0.10% | 0.0875% |

### [1.4] Chức Nữ (Tổng `listItem` = `100.00%` khi `lv < 99`, `87.50%` + `12.50%` Linh Thú khi `lv >= 99`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm (`lv < 99`) | XS thực tế (`lv >= 99`) |
|---:|---|---|---:|---:|---|---:|---:|---:|
| ★ | **Linh Thú Phi Phong** | Red (Đỏ) | -1 | 1 | Linh Thú | 0.125 *(roll trước)* | 0.00% | **12.50%** |
| 1 | Thần dụ vũ | Orange (Cam) | 0 | 1 | Trang bị | 0.075 | 7.50% | 6.5625% |
| 2 | Kim ti diệu dương | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.505 | 50.50% | 44.1875% |
| 3 | Điệp vũ ô dương | Purple (Tím) | 0 | 1 | Trang bị | 0.25 | 25.00% | 21.875% |
| 4 | Điệp vũ ô dương | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.01 | 1.00% | 0.875% |
| 5 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 10 | Mảnh (x10) | 0.06 | 6.00% | 5.25% |
| 6 | Phượng vũ long | Red (Đỏ) | 3 | 10 | Mảnh (x10) | 0.05 | 5.00% | 4.375% |
| 7 | Băng tinh tuyết vũ | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.05 | 5.00% | 4.375% |

