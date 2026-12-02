# 05. Tỉ lệ bạo kích khi nuôi Thần Thú & Danh sách Thần Thú

## Thông số nền & Chi phí
- **`dmgBase`**: `165` | **`defBase`**: `103` | **`hpBase`**: `261`
- **`expBase`**: `1000` | **`exp`**: `40`
- **Nuôi Bạc**: `freePet * 60000` | **Nuôi Xu**: `Xu >= 120`
- **Tỉ lệ bạo kích (Server-only)**: `UserCode_NuoiThanThu` là stub `40` byte trên client; mọi roll bạo kích nuôi thần thú nằm hoàn toàn trên server và trả kết quả về qua `NuoiCb`.

## 8 cấp Linh Thú (`listCapLinhThu`)

| Cấp | Tên Linh Thú | Exp yêu cầu |
|---:|---|---:|
| 0 | Dũng võ | 500 |
| 1 | Băng tâm | 2,000 |
| 2 | Linh động | 5,000 |
| 3 | Hóa thần | 10,000 |
| 4 | Phá không | 20,000 |
| 5 | Quy hư | 50,000 |
| 6 | U minh | 200,000 |
| 7 | Tiên giới | 500,000 |

## 12 Thần Thú & Kỹ Năng (`PetData.list`)

| # | Tên Thần Thú | Kỹ năng 1 | Mô tả 1 | Kỹ năng 2 | Mô tả 2 |
|---:|---|---|---|---|---|
| 0 | Côn Bằng | Kim Vũ | Mỗi cấp giảm 1% sát thương | Ưng trảo | Mỗi cấp tăng 0.5% phản kích, 10% sát thương phản kích |
| 1 | Thiên Điểu | Thiên Bích | Mỗi cấp giảm 1% sát thương khi máu dưới 65% | ĐIểu phệ | Mỗi cấp tăng 1% sát thương bạo kích |
| 2 | Già Lâu La | Phong Hộ | Mỗi cấp giảm 1% sát thương trong 3 lượt đầu | Phong độc | Hiệu ứng độc rút thêm 0.3% lính |
| 3 | Thanh Loan | Loan Thể | Mỗi cấp giảm 1% sát thương khi bị hiệu ứng bất lợi | Loan minh | Mỗi cấp tăng 0.5% minh mẫn |
| 4 | Hỏa Diệm | Hỏa Thuẫn | Mỗi cấp giảm 1% sát thương khi máu trên 65% | Nộ hỏa | Mỗi cấp tăng 100% sát thương thiêu đốt, giảm thêm 1% hồi phục |
| 5 | Lôi Long | Lôi Phòng | Mỗi cấp tăng 1% chống đỡ khi bị choáng | Lôi phạt | Mỗi cấp tăng 1% khống chế |
| 6 | Uyên Long | Uyên Linh | Mỗi cấp tăng 1% hồi máu |  |  |
| 7 | Ám Long | Ám Mạc | Mỗi cấp giảm 1% sát thương, nhưng sát thương gây ra giảm 0.5% |  |  |
| 8 | Ma Long | Ma Ngự | Mỗi cấp giảm 1% sát thương khi không nhận sát thương trực tiếp |  |  |
| 9 | Địa Long | Địa Linh | Mỗi cấp tăng 0.5% lính |  |  |
| 10 | Kim Long | Kim thuẫn | Mỗi cấp giảm 1% sát thương khi chống đỡ |  |  |
| 11 | Hắc Long | Hắc khí | Mỗi cấp giảm 1% chính xác của kẻ địch |  |  |
