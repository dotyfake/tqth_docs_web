# 12. Tỉ lệ & Dữ liệu Mệnh Tinh

Nguồn: `MenhTinhManager.data` (`MenhTinhData` từ `level0` MonoBehaviour `pid=114905`), `MenhTinhManager`, `MenhTinhData`, `MenhTinhC`, `Index$$GetValueMenhTinh` (`0x14378ec`) & `PlayerNew$$UserCode_SanMenh` (`libil2cpp.so`).

## Tổng quan cơ chế & Công thức
- **5 bậc Săn Mệnh (`listRate[0..4]`, `rollData[0..4]`, `priceRoll[0..4]`)**:
  - Ở mỗi bậc `0..4`, tổng trọng số trong `listRate[bac]` luôn bằng **`10,000`** (tỉ lệ `%` = `weight / 100`).
  - Sau mỗi lần Săn Mệnh (bằng Bạc hoặc Xu khi bật `toggleRollXu`), có xác suất **`rollData[bac].i2`%** mở khóa lên bậc kế tiếp (`40% → 30% → 20% → 10% → 0%`). Riêng **Bậc 4** không có tùy chọn roll thẳng bằng Xu (`priceRoll[4].int1 = 0`).
- **7 phẩm chất Mệnh Tinh (`types[0..6]`)**:
  - `type = 0` (**Trắng**): `4` tên rác (*Vô Tài, Thập Suy, Cửu Bại, Tảo Bá*), không cho chỉ số chiến đấu (`exp = 0`), giá bán `1,000 Bạc`.
  - `type = 1..6` (**Lục → Vàng → Đỏ → Tím → Cam → Chân/Hồng**): mỗi phẩm chất gồm `11` Mệnh Tinh tương ứng `11` thuộc tính `thuocTinh[0..10]`.
- **Công thức EXP lên cấp (`MenhTinhData$$GetStringExp @ 0x14c7ea4`)**:
  - $\text{EXP cần} = \text{type.exp} \times 2^{\text{lv} + 1}$ (với `lv` hiện tại bắt đầu từ `0`).
- **Công thức chỉ số Mệnh Tinh (`Index$$GetValueMenhTinh @ 0x14378ec`)**:
  - $\text{Value} = (\text{indexA} + \text{indexB} \times (\text{type} - 1)) + (\text{indexC} + \text{indexD} \times (\text{type} - 1)) \times \text{lv}$
  - Với `type = 1..6` (*Lục = 1, Vàng = 2, Đỏ = 3, Tím = 4, Cam = 5, Chân/Hồng = 6*) và cấp `lv >= 0`.
- **Ghi chú server**: `PlayerNew$$UserCode_SanMenh__String__Int32__Boolean` (`0x1756c78`) và các `UserCode_*MenhTinh*` trên APK client đều là stub `ret` rỗng → server thực thi random dựa trên cấu hình `MenhTinhData` và trả kết quả về `MenhTinhManager$$SanMenhCb`.

## Tỉ lệ ra Mệnh Tinh theo 5 bậc Săn Mệnh (`listRate` & `rollData`)

| Bậc | Chi phí Bạc (`rollData.i1`) | Chi phí Xu (`priceRoll.int1`) | Tỉ lệ lên bậc (`i2`) | Trắng (`0`) | Lục (`1`) | Vàng (`2`) | Đỏ (`3`) | Tím (`4`) | Cam (`5`) | Hồng / Chân (`6`) | Tổng trọng số |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 8,000 | 60 | 40% | 48.00% (`4,800`) | 50.00% (`5,000`) | 2.00% (`200`) | 0% | 0% | 0% | 0% | 10,000 |
| 1 | 10,000 | 150 | 30% | 35.00% (`3,500`) | 60.00% (`6,000`) | 4.00% (`400`) | 1.00% (`100`) | 0% | 0% | 0% | 10,000 |
| 2 | 20,000 | 600 | 20% | 30.00% (`3,000`) | 59.80% (`5,980`) | 8.00% (`800`) | 2.00% (`200`) | 0.20% (`20`) | 0% | 0% | 10,000 |
| 3 | 40,000 | 1,500 | 10% | 19.00% (`1,900`) | 55.00% (`5,500`) | 20.50% (`2,050`) | 5.00% (`500`) | 0.40% (`40`) | 0.10% (`10`) | 0% | 10,000 |
| 4 | 80,000 | — (`0`) | 0% | 1.30% (`130`) | 47.50% (`4,750`) | 40.00% (`4,000`) | 10.00% (`1,000`) | 0.98% (`98`) | 0.20% (`20`) | 0.02% (`2`) | 10,000 |

## Bảng 7 bậc phẩm chất Mệnh Tinh (`types`)

| `type` | Phẩm chất | Mã màu | `exp` gốc | Giá bán (Bạc) | Tên mẫu (`listName`) |
|---:|---|---|---:|---:|---|
| 0 | Trắng *(rác)* | `#FFFFFF` | 0 | 1,000 | Vô Tài, Thập Suy, Cửu Bại, Tảo Bá |
| 1 | Lục | `#00FF00` | 30 | 2,500 | Bá Khí, Linh Pháp, Thần Mục, Kiên Giáp, Pháp Thể, Bất Khuất, Cự Tượng, Nộ Hỏa, Mê Tung, Viễn Dương, Định Hải |
| 2 | Vàng | `#FFCD00` | 60 | 5,000 | Lôi Đình, Hàn Băng, Ám Toàn, Huyền Quang, Tật Phong, U Minh, Sương Ảnh, Thiên Cương, Lưu Tinh, Khôi Tinh, Trấn Tinh |
| 3 | Đỏ | `#FF0003` | 120 | 10,000 | Phá Quân, Tham Lang, Quỷ Mưu, Bàn Thạch, Cự Môn, Thiên Đồng, Vũ Khúc, Thái Dương, Thái Âm, Thất Sát, Liêm Trinh |
| 4 | Tím | `#B53BFF` | 240 | 25,000 | Cửu Long, Âm Thần, Ngôn Xuất, Kim Cương, Lục Nhiệm, Giai Không, Nghịch Thiên, Quỷ Thần, Cửu Cung, Sảo Thiên, Hình Thiên |
| 5 | Cam | `#FF7300` | 480 | 50,000 | Chiến Thần, Hỗn Nguyên, Khởi Tẫn, Thái Sơn, Thiên Sinh, Tịch Diệt, Thiên Thọ, La Hầu, Thiên Cơ, Thất TIễn, Bất Tử |
| 6 | Hồng / Chân | `#FF7AE0` | 960 | 100,000 | Chân Chiến Thần, Chân Hỗn Nguyên, Chân Khởi Tẫn, Chân Thái Sơn, Chân Thiên Sinh, Chân Tịch Diệt, Chân Thiên Thọ, Chân La Hầu, Chân Thiên Cơ, Chân Thất TIễn, Chân Bất Tử |

## Bảng 11 thuộc tính Mệnh Tinh (`thuocTinh` & `listValue`)

| # | Thuộc tính | `indexA` | `indexB` | `indexC` | `indexD` | Lục `lv=0` | Mỗi `+1 lv` (Lục) | Đỏ `lv=0` | Chân `lv=0` |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | Công | 100 | 75 | 50 | 25 | 100 | +50 | 250 | 475 |
| 1 | Công phép | 200 | 150 | 100 | 50 | 200 | +100 | 500 | 950 |
| 2 | Công mưu | 60 | 45 | 30 | 15 | 60 | +30 | 150 | 285 |
| 3 | Thủ | 80 | 60 | 40 | 20 | 80 | +40 | 200 | 380 |
| 4 | Thủ phép | 160 | 120 | 80 | 40 | 160 | +80 | 400 | 760 |
| 5 | Thủ mưu | 48 | 27 | 24 | 12 | 48 | +24 | 102 | 183 |
| 6 | **Lính** | 1,000 | 750 | 500 | 250 | 1,000 | +500 | 2,500 | 4,750 |
| 7 | Bạo kích | 10 | 5 | 10 | 5 | 10 | +10 | 20 | 35 |
| 8 | Né tránh | 10 | 5 | 10 | 5 | 10 | +10 | 20 | 35 |
| 9 | Chính xác | 10 | 5 | 10 | 5 | 10 | +10 | 20 | 35 |
| 10 | Dẻo dai | 10 | 5 | 10 | 5 | 10 | +10 | 20 | 35 |

## Chi phí mở ô Mệnh Tinh (`priceUnlock`)

| Lần mở | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Xu (`priceUnlock`)** | 120 | 300 | 600 | 1,200 | 3,000 | 6,000 | 12,000 | 30,000 |
