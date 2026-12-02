# 11. Tỉ lệ & Dữ liệu Ủy Phái

Nguồn: `DataManager.dataUyPhai`, `UyPhaiUnit` (`dump.cs`), `UyPhaiManager` & `DataManager$$GetPriceXoaDongBang` (`libil2cpp.so`).

## Tổng quan cơ chế & Công thức
- **2 nhánh Ủy Phái**:
  - `dataUyPhai[0]` (`k = 0`): **Ngựa** (`TypeItem = 1`), gồm 5 bậc: *Sơ Cấp → Hạ Cấp → Trung Cấp → Bá Lạc → Bật Mã Ôn*.
  - `dataUyPhai[1]` (`k = 1`): **Phi Phong** (`TypeItem = 4`), gồm 5 bậc: *Sơ Cấp → Hạ Cấp → Trung Cấp → Cơ Vân → Chức Nữ*.
- **Chi phí Xu thực tế (`UyPhaiUnit.PriceXu`)**: `PriceXu = (priceXu * 3) // 2` (`1.5x` giá gốc `priceXu`).
- **Chi phí xóa đóng băng (`DataManager$$GetPriceXoaDongBang(time)`)**: `floor(time / 60) * 2 + 3` Xu (với `time` là số giây đóng băng còn lại).
- **Điều kiện Linh Thú (`UyPhaiUnit$$GetItem(k, lv)`)**:
  - Nếu `lv >= 99` (`0x63`), hệ thống roll trước `Random.value < linhthu.percent`; nếu trúng sẽ nhận **Linh Thú** (`id = -1`, phẩm chất theo `linhthu.phamChat`, số lượng `linhthu.num`).
  - Nếu `lv < 99` hoặc không trúng Linh Thú, roll tích lũy trên `listItem` theo `percent`. Trong đó `num = 1` là trang bị nguyên, `num > 1` là số lượng **mảnh**.
- **Ghi chú server**: `PlayerNew$$UserCode_UyPhai` (`0x17549dc`) trên APK client là stub `ret` rỗng; lượt roll thực tế khi nhấn Ủy Phái diễn ra trên server và trả kết quả về `UyPhaiManager$$UyPhaiCb`.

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

### [0.3] Bá Lạc (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Việt ảnh | Green (Lục) | 6 | 1 | Trang bị | 0.15 | 15.00% |
| 2 | Bôn tiêu | Blue (Lam) | 5 | 2 | Mảnh (x2) | 0.15 | 15.00% |
| 3 | Phiên vũ | Blue (Lam) | 6 | 2 | Mảnh (x2) | 0.2 | 20.00% |
| 4 | Bạch thố | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.15 | 15.00% |
| 5 | Truy phong | Yellow (Vàng) | 5 | 5 | Mảnh (x5) | 0.15 | 15.00% |
| 6 | Đích lô | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.05 | 5.00% |
| 7 | Xích thố | Red (Đỏ) | 5 | 10 | Mảnh (x10) | 0.05 | 5.00% |
| 8 | Kỳ lân | Purple (Tím) | 0 | 1 | Trang bị | 0.1 | 10.00% |

### [0.4] Bật Mã Ôn (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Hải trĩ | Orange (Cam) | 0 | 1 | Trang bị | 0.05 | 5.00% |
| 2 | Kỳ lân | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.003 | 0.30% |
| 3 | Kỳ lân | Purple (Tím) | 0 | 1 | Trang bị | 0.196 | 19.60% |
| 4 | Xích thố | Red (Đỏ) | 5 | 10 | Mảnh (x10) | 0.194 | 19.40% |
| 5 | Truy phong | Yellow (Vàng) | 5 | 5 | Mảnh (x5) | 0.21 | 21.00% |
| 6 | Đích lô | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.14 | 14.00% |
| 7 | Item(t=1, pc=3, id=6) | Yellow (Vàng) | 6 | 5 | Mảnh (x5) | 0.205 | 20.50% |
| 8 | Item(t=1, pc=5, id=2) | Purple (Tím) | 2 | 20 | Mảnh (x20) | 0.002 | 0.20% |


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

### [1.3] Cơ Vân (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Bì kỳ lân | Blue (Lam) | 5 | 2 | Mảnh (x2) | 0.2 | 20.00% |
| 2 | Kim ti kỳ lân | Yellow (Vàng) | 3 | 5 | Mảnh (x5) | 0.33 | 33.00% |
| 3 | Kim ti diệu dương | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.3 | 30.00% |
| 4 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 10 | Mảnh (x10) | 0.01 | 1.00% |
| 5 | Phượng vũ long | Red (Đỏ) | 3 | 10 | Mảnh (x10) | 0.01 | 1.00% |
| 6 | Điệp vũ ô dương | Purple (Tím) | 0 | 1 | Trang bị | 0.149 | 14.90% |
| 7 | Điệp vũ ô dương | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.001 | 0.10% |

### [1.4] Chức Nữ (Tổng `percent` listItem = `1.0000`)

| # | Vật phẩm | Phẩm chất | `id` | Số lượng (`num`) | Dạng | Tỉ lệ (`percent`) | Phần trăm |
|---:|---|---|---:|---:|---|---:|---:|
| 1 | Thần dụ vũ | Orange (Cam) | 0 | 1 | Trang bị | 0.075 | 7.50% |
| 2 | Kim ti diệu dương | Yellow (Vàng) | 4 | 5 | Mảnh (x5) | 0.505 | 50.50% |
| 3 | Điệp vũ ô dương | Purple (Tím) | 0 | 1 | Trang bị | 0.25 | 25.00% |
| 4 | Điệp vũ ô dương | Purple (Tím) | 0 | 20 | Mảnh (x20) | 0.01 | 1.00% |
| 5 | Huyền vũ anh hoa | Red (Đỏ) | 2 | 10 | Mảnh (x10) | 0.06 | 6.00% |
| 6 | Phượng vũ long | Red (Đỏ) | 3 | 10 | Mảnh (x10) | 0.05 | 5.00% |
| 7 | Băng tinh tuyết vũ | Red (Đỏ) | 4 | 10 | Mảnh (x10) | 0.05 | 5.00% |

