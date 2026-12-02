# 04. Tỉ lệ Cải Tiến tướng & Cải Tiến Sở Nghiên Cứu

## Cải Tiến tướng (`ImproveData` & `ImproveManager$$LogicCaiTien`)
- **`xuBaseCs`**: `300`
- **Chi phí Xu 4 mức (`priceBase`)**: `[2, 6, 30, 100]`
- **Trần chỉ số (`cap`)**: `currentCharacter.ct + TeDanInfo.GetCaiTien + 21` (`GetCaiTien = teDan.list[12].level // 2` nếu `Count >= 13`)
- **Logic 4 loại (`typeCt = 0..3`)**:
  - `0`: Mỗi chỉ số lấy `Random.Range(max(1, stat - 25), stat + 6)`, kẹp `[1, cap]`.
  - `1`: Nếu `stat <= 15` → `+5`; ngược lại `Random.Range(max(1, stat - 25), stat + 6)`.
  - `2`: Nếu `stat <= 20` → `+5`; ngược lại `Random.Range(max(1, stat - 15), stat + 6)`.
  - `3`: Nếu `stat <= 25 && character.field_0x18 >= 5` → `+5`; ngược lại `Random.Range(max(1, stat - 10), stat + 6)`.
- **Chuyển tâm (`ChuyenTamBonus20`)**: `costXu = numChuyenTam * 90 + 90`; `costPointTiemNang = costXu // 3`.
- **Ghi chú server**: `UserCode_CaiTien` trên client là stub `4` byte.

## Sở Nghiên Cứu (`SoNghienCuu` & `CaiTienSnc`)
- **Chi phí làm mới (`LamMoi`)**: `type 0` = `10,000` Bạc | `type 1` = `30` Xu | `type 2` = `60` Xu
- **Ghi chú server**: `UserCode_CaiTienSnc` trên client là stub `40` byte (RNG thuộc về server).

### Bảng 20 mốc `valueUp` (chi phí nâng = `valueUp * 1000` Chiến tích)

| Cấp (Index) | `valueUp` | Chi phí Chiến tích |
|---:|---:|---:|
| 0 | 2 | 2,000 |
| 1 | 8 | 8,000 |
| 2 | 18 | 18,000 |
| 3 | 32 | 32,000 |
| 4 | 50 | 50,000 |
| 5 | 72 | 72,000 |
| 6 | 98 | 98,000 |
| 7 | 128 | 128,000 |
| 8 | 162 | 162,000 |
| 9 | 200 | 200,000 |
| 10 | 250 | 250,000 |
| 11 | 300 | 300,000 |
| 12 | 350 | 350,000 |
| 13 | 400 | 400,000 |
| 14 | 450 | 450,000 |
| 15 | 500 | 500,000 |
| 16 | 550 | 550,000 |
| 17 | 600 | 600,000 |
| 18 | 650 | 650,000 |
| 19 | 700 | 700,000 |

### Bảng 12 nhánh Sở Nghiên Cứu (`units`)

| # | Tên | `numLock` | `valueBase` | `scaleMax` | `rate` (%) |
|---:|---|---:|---:|---:|:---:|
| 0 | công | 10 | 72 | 104 | False |
| 1 | chiến pháp | 10 | 157 | 91 | False |
| 2 | mưu lược | 10 | 38 | 103 | False |
| 3 | thủ | 40 | 50 | 90 | False |
| 4 | thủ phép | 40 | 120 | 95 | False |
| 5 | thủ mưu | 40 | 30 | 92 | False |
| 6 | bạo kích | 70 | 50 | 40 | True |
| 7 | né tránh | 70 | 50 | 40 | True |
| 8 | chính xác | 70 | 50 | 40 | True |
| 9 | bền bỉ | 100 | 50 | 40 | True |
| 10 | chống đỡ | 100 | 50 | 40 | True |
| 11 | thống lĩnh | 100 | 196 | 107 | False |
