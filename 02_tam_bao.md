# 02. Tỉ lệ & phần thưởng Tầm Bảo

## Chi phí & Ghi chú Server
- **`numCt`**: `12000` (Chiến tích cơ bản)
- **`numXu`**: `240` (Xu cơ bản)
- **`numUp`**: `1000`
- **Công thức (`TambaoData.GetCt` / `GetXu`)**: `type==0 -> numCt, type!=0 -> numXu; multiplier = (3 if x != 0 else 1) * min(num + 2, 8) / 8`
- **Ghi chú server**: Xác suất roll ô thưởng nằm hoàn toàn trên server (`PlayerNew$$UserCode_TamBao` là stub `40` byte trên client).

## Danh sách phần thưởng `list_x1` (khi `count != 1`)

| Ô | Tên phần thưởng | `value` | `numA` | `numB` |
|---:|---|---:|---:|---:|
| 0 | Thánh thú thạch | 1 | 11 | 0 |
| 1 | Cửu anh (mảnh) | -2 | 3 | 0 |
| 2 | Bạc | 30000 | 60 | 0 |
| 3 | Tam tiêm đao (mảnh) | 0 | 5 | 0 |
| 4 | Đột phi lệnh | 3 | 27 | 0 |
| 5 | Tái long tước (mảnh) | 0 | 5 | 0 |
| 6 | Chiến tích | 4000 | 22 | 0 |
| 7 | Lệnh bài | 100 | 15 | 0 |
| 8 | Tư mã pháp (mảnh) | 0 | 3 | 0 |
| 9 | Tinh thạch | 10 | 20 | 0 |
| 10 | Bạch bá vương (mảnh) | 0 | 2 | 0 |
| 11 | Câu xà (mảnh) | -2 | 3 | 0 |
| 12 | Lượt | 1 | 18 | 0 |
| 13 | Phi vũ phong (mảnh) | 0 | 6 | 0 |
| 14 | Lúa | 15000 | 40 | 0 |
| 15 | Lục hòa giáp (mảnh) | 0 | 4 | 0 |
| 16 | Linh thạch | 5 | 35 | 0 |
| 17 | Điểm tiềm năng | 2 | 16 | 0 |
| 18 | Thúc phát kim (mảnh) | 0 | 2 | 0 |
| 19 | Binh hồn | 5 | 3 | 0 |

## Danh sách phần thưởng `list_x3` (khi `count == 1`)

| Ô | Tên phần thưởng | `value` | `numA` | `numB` |
|---:|---|---:|---:|---:|
| 0 | Thánh thú thạch | 3 | 11 | 0 |
| 1 | Thao thiết (mảnh) | 0 | 3 | 0 |
| 2 | Bạc | 90000 | 60 | 0 |
| 3 | Thủy linh cung (mảnh) | -1 | 5 | 0 |
| 4 | Đột phi lệnh | 9 | 27 | 0 |
| 5 | Sĩ Hỏa Phượng (mảnh) | -1 | 5 | 0 |
| 6 | Chiến tích | 12000 | 22 | 0 |
| 7 | Lệnh bài | 300 | 15 | 0 |
| 8 | Thiên chiếu thư (mảnh) | -1 | 3 | 0 |
| 9 | Tinh thạch | 30 | 20 | 0 |
| 10 | Phỉ thúy lộc (mảnh) | -1 | 2 | 0 |
| 11 | Bạch ly (mảnh) | 0 | 3 | 0 |
| 12 | Lượt | 3 | 18 | 0 |
| 13 | Tinh vân vũ (mảnh) | -1 | 6 | 0 |
| 14 | Lúa | 45000 | 40 | 0 |
| 15 | Long lân khải (mảnh) | -1 | 4 | 0 |
| 16 | Linh thạch | 15 | 35 | 0 |
| 17 | Điểm tiềm năng | 6 | 16 | 0 |
| 18 | Hỗn nguyên bố (mảnh) | -1 | 2 | 0 |
| 19 | Binh hồn | 15 | 3 | 0 |
