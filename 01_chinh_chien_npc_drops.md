# 01. Tỉ lệ rớt trang bị & binh hồn khi Chinh Chiến (đánh NPC)

## Tổng quan
- **Tổng NPC hợp lệ**: `835` (bỏ qua `34` slot PPtr rỗng `pid = 0`)
- **Tổng NPC có drop**: `108` (`Trang bị`: `98`, `Binh hồn`: `10`, `itemR1`: `0`)
- **Ngưỡng nhãn hiển thị UI (`ItemReward.get_tile`)**: `percent < 0.1` → *Thấp*; `0.1 <= percent < 0.3` → *Vừa*; `percent >= 0.3` → *Cao*.
- **Ghi chú server**: `CmdSetEndGameNpc` trên client chỉ gửi RPC; phép roll rơi đồ thực tế diễn ra trên server (`#if UNITY_SERVER`).

## Bảng Binh Hồn (`10` NPC)

| Area | Map (Lane) | NPC | Level | Chiến tích | `percent` | `percentBonus` | Mức UI |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | Tà Sơn | Kiến Đạt | 138 | 2 | 0.35 | 5.0 | Cao (>=0.3) |
| 1 | Tà Sơn | Kha Na | 143 | 0 | 0.4 | 5.0 | Cao (>=0.3) |
| 1 | Tà Sơn | Sa Nhân Hòa | 144 | 0 | 0.4 | 5.0 | Cao (>=0.3) |
| 1 | Cát Mộc Nãi | Quế Thạch | 149 | 2 | 0.35 | 8.0 | Cao (>=0.3) |
| 1 | Cát Mộc Nãi | Dương Du | 152 | 0 | 0.4 | 8.0 | Cao (>=0.3) |
| 2 | Đức Quảng | Triệu Dương | 138 | 2 | 0.35 | 5.0 | Cao (>=0.3) |
| 2 | Đức Quảng | Tăng Siêu | 140 | 0 | 0.4 | 5.0 | Cao (>=0.3) |
| 2 | Đức Quảng | Trịnh Thắng | 140 | 0 | 0.4 | 5.0 | Cao (>=0.3) |
| 2 | Tần Châu | Đoàn Kim | 144 | 2 | 0.35 | 8.0 | Cao (>=0.3) |
| 2 | Tần Châu | Triệu Hiên | 148 | 0 | 0.4 | 8.0 | Cao (>=0.3) |

## Bảng toàn bộ Trang Bị rớt (`98` NPC)

| # | Area | Map (Lane) | NPC | Level | Chiến tích | Vật phẩm | Type | Phẩm chất | ID | `percent` | `percentBonus` | Mức UI |
|---:|---:|---|---|---:|---:|---|---:|---:|---:|---:|---:|---|
| 1 | 0 | Giặc Khăn Vàng | Ba Tài | 3 | 16 | Đồng quân khải (White - Giáp) | 3 | 0 | 0 | 0.33 | 0.0 | Cao (>=0.3) |
| 2 | 0 | Đổng Trác | Phiên Trù | 17 | 72 | Ngân quân khải (White - Giáp) | 3 | 0 | 3 | 0.25 | 0.0 | Vừa (0.1..<0.3) |
| 3 | 0 | Đổng Trác | Trương Tế | 18 | 96 | Hàn băng kiếm (Green - VũKhí) | 0 | 1 | 0 | 0.16 | 0.0 | Vừa (0.1..<0.3) |
| 4 | 0 | Đổng Trác | Đổng Man | 18 | 96 | Kim lệ ngọc chùy (Green - VũKhí) | 0 | 1 | 1 | 0.16 | 0.0 | Vừa (0.1..<0.3) |
| 5 | 0 | Công Tôn Toản | Công Tôn Kỷ | 26 | 0 | Ngư lân thiết giáp (Green - Giáp) | 3 | 1 | 0 | 0.22 | 0.0 | Vừa (0.1..<0.3) |
| 6 | 0 | Công Tôn Toản | Điền Dự | 27 | 0 | Trường nha mâu (Green - VũKhí) | 0 | 1 | 3 | 0.18 | 0.0 | Vừa (0.1..<0.3) |
| 7 | 0 | Công Tôn Toản | Quan Tĩnh | 28 | 0 | Thất tinh kiếm (Green - VũKhí) | 0 | 1 | 4 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 8 | 0 | Tiểu Thế Lực | Trần Hàn | 25 | 0 | Thiết bảo kiếm (White - VũKhí) | 0 | 0 | 2 | 0.3 | 0.0 | Cao (>=0.3) |
| 9 | 0 | Tiểu Thế Lực | Trương Mạc | 26 | 0 | Ngân liên hoàn giáp (White - Giáp) | 3 | 0 | 4 | 0.3 | 0.0 | Cao (>=0.3) |
| 10 | 0 | Tiểu Thế Lực | Trương Siêu | 27 | 0 | Long thiệt cung (Green - VũKhí) | 0 | 1 | 5 | 0.25 | 0.0 | Vừa (0.1..<0.3) |
| 11 | 0 | Tiểu Thế Lực | Vương Lãng | 28 | 0 | Kim lâu y (Green - Giáp) | 3 | 1 | 1 | 0.12 | 0.0 | Vừa (0.1..<0.3) |
| 12 | 0 | Viên Thuật |  | 34 | 0 | Thiết tỏa giáp (Green - Giáp) | 3 | 1 | 2 | 0.18 | 0.0 | Vừa (0.1..<0.3) |
| 13 | 0 | Viên Thuật |  | 34 | 0 | Lực hợp thương (Blue - VũKhí) | 0 | 2 | 1 | 0.08 | 0.0 | Thấp (<0.1) |
| 14 | 0 | Viên Thuật |  | 35 | 0 | Ác kỳ kinh (White - Sách) | 2 | 0 | 1 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 15 | 0 | Viên Thuật |  | 36 | 0 | Phương cân (White - Mũ) | 5 | 0 | 1 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 16 | 0 | Viên Thuật |  | 37 | 0 | Thiết tỏa giáp (Green - Giáp) | 3 | 1 | 2 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 17 | 0 | Viên Thuật |  | 38 | 0 | Xích xà thương (Yellow - VũKhí) | 0 | 3 | 0 | 0.05 | 0.0 | Thấp (<0.1) |
| 18 | 0 | Trương Lỗ | Trương Phú | 37 | 0 | Tây thục địa hình đồ (Green - Sách) | 2 | 1 | 0 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 19 | 0 | Trương Lỗ | Thân Đam | 38 | 0 | Tật phong khải (Blue - Giáp) | 3 | 2 | 2 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 20 | 0 | Lưu Biểu |  | 44 | 0 | Xuân thu tả truyền (Green - Sách) | 2 | 1 | 2 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 21 | 0 | Lưu Biểu |  | 46 | 0 | Luân cân (White - Mũ) | 5 | 0 | 2 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 22 | 0 | Lưu Biểu |  | 46 | 0 | Cửu cung giáp (Blue - Giáp) | 3 | 2 | 4 | 0.13 | 0.0 | Vừa (0.1..<0.3) |
| 23 | 0 | Lưu Biểu |  | 48 | 0 | Nhuyễn ngọc giáp (Blue - Giáp) | 3 | 2 | 5 | 0.14 | 0.0 | Vừa (0.1..<0.3) |
| 24 | 0 | Lưu Biểu |  | 48 | 0 | Phong vân văn sĩ (Green - Mũ) | 5 | 1 | 0 | 0.05 | 0.0 | Thấp (<0.1) |
| 25 | 0 | Nghiêm Bạch Hổ |  | 45 | 0 | Bình man chỉ chưởng (Green - Sách) | 2 | 1 | 1 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 26 | 0 | Nghiêm Bạch Hổ |  | 45 | 0 | Ngân long giáp (Blue - Giáp) | 3 | 2 | 3 | 0.175 | 0.0 | Vừa (0.1..<0.3) |
| 27 | 0 | Nghiêm Bạch Hổ |  | 46 | 0 | Bách hồn đao (Green - VũKhí) | 0 | 1 | 6 | 0.25 | 0.0 | Vừa (0.1..<0.3) |
| 28 | 0 | Nghiêm Bạch Hổ |  | 47 | 0 | Liễu diệp thương (Blue - VũKhí) | 0 | 2 | 2 | 0.14 | 0.0 | Vừa (0.1..<0.3) |
| 29 | 0 | Lưu Chương |  | 54 | 0 | Ngô tử (Blue - Sách) | 2 | 2 | 1 | 0.07 | 0.0 | Thấp (<0.1) |
| 30 | 0 | Lưu Chương |  | 55 | 0 | Lượng ngân thương (Blue - VũKhí) | 0 | 2 | 4 | 0.18 | 0.0 | Vừa (0.1..<0.3) |
| 31 | 0 | Lưu Chương |  | 56 | 0 | Kim hà quan (Green - Mũ) | 5 | 1 | 1 | 0.075 | 0.0 | Thấp (<0.1) |
| 32 | 0 | Lưu Chương |  | 57 | 0 | Ngân vân giáp (Green - Giáp) | 3 | 1 | 3 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 33 | 0 | Lưu Chương |  | 58 | 0 | Bạch ngân sư tử (Yellow - Giáp) | 3 | 3 | 1 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 34 | 0 | Mã Đằng | Thành Công Anh | 64 | 0 | Long tuyền kiếm (Green - VũKhí) | 0 | 1 | 7 | 0.25 | 0.0 | Vừa (0.1..<0.3) |
| 35 | 0 | Mã Đằng | Diêm Hành | 65 | 0 | Tử nhuyễn thương (Blue - VũKhí) | 0 | 2 | 5 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 36 | 0 | Mã Đằng | Trình Ngân | 66 | 0 | Tử kim giáp (Green - Giáp) | 3 | 1 | 4 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 37 | 0 | Mã Đằng | Lý Kham | 67 | 0 | Đoạn hồn thương (Yellow - VũKhí) | 0 | 3 | 2 | 0.06 | 0.0 | Thấp (<0.1) |
| 38 | 0 | Mã Đằng | Hầu Tuyển | 67 | 0 | Mạc sĩ quân (Green - Mũ) | 5 | 1 | 2 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 39 | 0 | Mã Đằng | Mã Hưu | 68 | 0 | Quán thạch phủ (Red - VũKhí) | 0 | 4 | 0 | 0.04 | 0.0 | Thấp (<0.1) |
| 40 | 0 | Mạch Hoạch | Đổng Trà Na | 70 | 2 | Ngân diệp khải (Yellow - Giáp) | 3 | 3 | 3 | 0.12 | 0.0 | Vừa (0.1..<0.3) |
| 41 | 0 | Mạch Hoạch | Đóa Tư Đại Vương | 73 | 0 | Long phi đao (Yellow - VũKhí) | 0 | 3 | 3 | 0.14 | 0.0 | Vừa (0.1..<0.3) |
| 42 | 0 | Mạch Hoạch | Đái Lai Động Chúa | 75 | 0 | Trúc khải giáp (Blue - Giáp) | 3 | 2 | 6 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 43 | 0 | Mạch Hoạch | Mộc Lộc Đại Vương | 77 | 0 | Lệ cô đóa (Red - VũKhí) | 0 | 4 | 2 | 0.06 | 0.0 | Thấp (<0.1) |
| 44 | 0 | Mạch Hoạch | Mạnh Tiết | 78 | 0 | Ngọc tâm quan (Blue - Mũ) | 5 | 2 | 0 | 0.045 | 0.0 | Thấp (<0.1) |
| 45 | 0 | Viên Thiệu |  | 81 | 2 | Hồ đầu thương (Blue - VũKhí) | 0 | 2 | 6 | 0.22 | 0.0 | Vừa (0.1..<0.3) |
| 46 | 0 | Viên Thiệu |  | 81 | 0 | Phượng sĩ giáp (Yellow - Giáp) | 3 | 3 | 4 | 0.14 | 0.0 | Vừa (0.1..<0.3) |
| 47 | 0 | Viên Thiệu |  | 83 | 0 | Trúc khải giáp (Blue - Giáp) | 3 | 2 | 6 | 0.2 | 0.0 | Vừa (0.1..<0.3) |
| 48 | 0 | Viên Thiệu |  | 86 | 0 | Đoạn thủy (Red - VũKhí) | 0 | 4 | 4 | 0.07 | 0.0 | Thấp (<0.1) |
| 49 | 0 | Viên Thiệu |  | 88 | 0 | Lục hỏa giáp (Red - Giáp) | 3 | 4 | 0 | 0.03 | 0.0 | Thấp (<0.1) |
| 50 | 0 | Lữ Bố |  | 91 | 2 | Chân thiên cung (Blue - VũKhí) | 0 | 2 | 7 | 0.26 | 0.0 | Vừa (0.1..<0.3) |
| 51 | 0 | Lữ Bố |  | 94 | 0 | Item(t=3,pc=2,id=7) | 3 | 2 | 7 | 0.22 | 0.0 | Vừa (0.1..<0.3) |
| 52 | 0 | Lữ Bố |  | 96 | 0 | Bạch vũ mão (Blue - Mũ) | 5 | 2 | 1 | 0.07 | 0.0 | Thấp (<0.1) |
| 53 | 0 | Lữ Bố |  | 97 | 0 | Item(t=3,pc=3,id=6) | 3 | 3 | 6 | 0.13 | 0.0 | Vừa (0.1..<0.3) |
| 54 | 0 | Lữ Bố |  | 97 | 0 | Bàn long thương (Red - VũKhí) | 0 | 4 | 5 | 0.08 | 0.0 | Thấp (<0.1) |
| 55 | 0 | Lữ Bố |  | 99 | 0 | Ngũ long khải (Red - Giáp) | 3 | 4 | 1 | 0.035 | 0.0 | Thấp (<0.1) |
| 56 | 0 | Ngụy Quốc |  | 103 | 0 | Chân thiên cung (Blue - VũKhí) | 0 | 2 | 7 | 0.25 | 0.0 | Vừa (0.1..<0.3) |
| 57 | 0 | Ngụy Quốc |  | 103 | 0 | Phượng sĩ giáp (Yellow - Giáp) | 3 | 3 | 4 | 0.14 | 0.0 | Vừa (0.1..<0.3) |
| 58 | 0 | Ngụy Quốc |  | 104 | 0 | Bàn long thương (Red - VũKhí) | 0 | 4 | 5 | 0.09 | 0.0 | Thấp (<0.1) |
| 59 | 0 | Ngụy Quốc |  | 104 | 0 | Ngũ long khải (Red - Giáp) | 3 | 4 | 1 | 0.04 | 0.0 | Thấp (<0.1) |
| 60 | 0 | Thục Quốc |  | 107 | 0 | Bạch vũ mão (Blue - Mũ) | 5 | 2 | 1 | 0.08 | 0.0 | Thấp (<0.1) |
| 61 | 0 | Thục Quốc |  | 108 | 0 | Ngũ long khải (Red - Giáp) | 3 | 4 | 1 | 0.05 | 0.0 | Thấp (<0.1) |
| 62 | 0 | Thục Quốc |  | 108 | 0 | Bàn long thương (Red - VũKhí) | 0 | 4 | 5 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 63 | 0 | Ngô Quốc |  | 107 | 0 | Thất bảo khải (Red - Giáp) | 3 | 4 | 2 | 0.06 | 0.0 | Thấp (<0.1) |
| 64 | 0 | Ngô Quốc |  | 108 | 0 | Cửu vân quan (Yellow - Mũ) | 5 | 3 | 0 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 65 | 0 | Ngô Quốc |  | 108 | 0 | Ỷ thiên kiếm (Purple - VũKhí) | 0 | 5 | 2 | 0.07 | 0.0 | Thấp (<0.1) |
| 66 | 0 | Quan Độ |  | 107 | 0 | Thủy linh khải (Red - Giáp) | 3 | 4 | 3 | 0.07 | 0.0 | Thấp (<0.1) |
| 67 | 0 | Quan Độ |  | 108 | 0 | Gia cát cân (Yellow - Mũ) | 5 | 3 | 1 | 0.11 | 0.0 | Vừa (0.1..<0.3) |
| 68 | 0 | Quan Độ |  | 108 | 0 | Cổ đĩnh đao (Purple - VũKhí) | 0 | 5 | 3 | 0.08 | 0.0 | Thấp (<0.1) |
| 69 | 0 | Xích Bích |  | 107 | 0 | Hổ bì khôi (Yellow - Mũ) | 5 | 3 | 2 | 0.12 | 0.0 | Vừa (0.1..<0.3) |
| 70 | 0 | Xích Bích |  | 108 | 0 | Sư hoàng khải (Red - Giáp) | 3 | 4 | 4 | 0.08 | 0.0 | Thấp (<0.1) |
| 71 | 0 | Xích Bích |  | 108 | 0 | Song cổ kiếm (Purple - VũKhí) | 0 | 5 | 4 | 0.09 | 0.0 | Thấp (<0.1) |
| 72 | 0 | Kiếm Các | Lý Phúc | 114 | 0 | Long diễm thương (Red - VũKhí) | 0 | 4 | 8 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 73 | 0 | Kiếm Các | Lôi Đồng | 118 | 0 | Thất bảo khải (Red - Giáp) | 3 | 4 | 2 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 74 | 0 | Hán Thủy | Văn Sính | 114 | 0 | Long diễm thương (Red - VũKhí) | 0 | 4 | 8 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 75 | 0 | Hán Thủy | Giả Sung | 118 | 0 | Ỷ thiên kiếm (Purple - VũKhí) | 0 | 5 | 2 | 0.09 | 0.0 | Thấp (<0.1) |
| 76 | 0 | Nhu Tu Khẩu | Toàn Tự | 114 | 0 | Thủy linh khải (Red - Giáp) | 3 | 4 | 3 | 0.1 | 0.0 | Vừa (0.1..<0.3) |
| 77 | 0 | Nhu Tu Khẩu | Lữ Đại | 118 | 0 | Cổ đĩnh đao (Purple - VũKhí) | 0 | 5 | 3 | 0.09 | 0.0 | Thấp (<0.1) |
| 78 | 0 | Thành Đô | Vương Bình | 118 | 0 | Bá vương thương (Red - VũKhí) | 0 | 4 | 7 | 0.15 | 0.0 | Vừa (0.1..<0.3) |
| 79 | 0 | Thành Đô | Hướng Lãng | 122 | 0 | Thủy linh khải (Red - Giáp) | 3 | 4 | 3 | 0.11 | 0.0 | Vừa (0.1..<0.3) |
| 80 | 0 | Hứa Xương | Nhạc Lâm | 118 | 0 | Hắc phượng tường (Blue - Ấn) | 6 | 2 | 0 | 0.05 | 0.0 | Thấp (<0.1) |
| 81 | 0 | Hứa Xương | Tào Chương | 122 | 0 | Thanh hồng kiếm (Red - VũKhí) | 0 | 4 | 6 | 0.17 | 0.0 | Vừa (0.1..<0.3) |
| 82 | 0 | Kiến Nghiệp | Thái Sử Từ | 118 | 0 | Thất bảo khải (Red - Giáp) | 3 | 4 | 2 | 0.12 | 0.0 | Vừa (0.1..<0.3) |
| 83 | 0 | Kiến Nghiệp | Bộ Chất | 122 | 0 | Cửu vân quan (Yellow - Mũ) | 5 | 3 | 0 | 0.03 | 0.0 | Thấp (<0.1) |
| 84 | 0 | Tam Quốc Quần Anh | Sách Pháp Lưu | 128 | 2 | Long lân khải (Purple - Giáp) | 3 | 5 | 2 | 0.03 | 0.0 | Thấp (<0.1) |
| 85 | 0 | Tam Quốc Quần Anh | Cơ Giới Lưu | 128 | 0 | Item(t=1,pc=5,id=3) | 1 | 5 | 3 | 0.05 | 0.0 | Thấp (<0.1) |
| 86 | 0 | Tam Quốc Quần Anh | Chiến Pháp Lưu | 128 | 0 | Phá thiên chùy (Orange - VũKhí) | 0 | 6 | 0 | 0.025 | 0.0 | Thấp (<0.1) |
| 87 | 1 | Hải Lạp Nhĩ | Bộ Lục Cô Xiển | 133 | 0 | Item(t=6,pc=5,id=3) | 6 | 5 | 3 | 0.025 | 0.0 | Thấp (<0.1) |
| 88 | 1 | Hải Lạp Nhĩ | Thổ Hề Siêu | 138 | 0 | Mị ảnh chi giáp (Purple - Giáp) | 3 | 5 | 1 | 0.03 | 0.0 | Thấp (<0.1) |
| 89 | 1 | Bạch Thành | Khâu Mặc Lăng Khải | 154 | 0 | Thần dụ vũ (Orange - PhiPhong) | 4 | 6 | 0 | 0.015 | 0.0 | Thấp (<0.1) |
| 90 | 1 | Bạch Thành | Khâu Mặc Lăng Kiệt | 154 | 0 | Hải trĩ (Orange - Ngựa) | 1 | 6 | 0 | 0.02 | 0.0 | Thấp (<0.1) |
| 91 | 1 | Xích Phong | Hạ Lại Thành | 164 | 0 | Vương giả hồn (Orange - Ấn) | 6 | 6 | 0 | 0.012 | 0.0 | Thấp (<0.1) |
| 92 | 1 | Xích Phong | Hạ Lại Gia | 164 | 0 | Liệt diễm quan (Orange - Mũ) | 5 | 6 | 0 | 0.012 | 0.0 | Thấp (<0.1) |
| 93 | 2 | Giang Lâm | Tổ Sơn | 133 | 0 | Item(t=6,pc=5,id=3) | 6 | 5 | 3 | 0.025 | 0.0 | Thấp (<0.1) |
| 94 | 2 | Giang Lâm | Vu Khiêm | 138 | 0 | Item(t=4,pc=5,id=3) | 4 | 5 | 3 | 0.05 | 0.0 | Thấp (<0.1) |
| 95 | 2 | Uyển Thành | Lưu Cương | 146 | 0 | Item(t=5,pc=5,id=2) | 5 | 5 | 2 | 0.02 | 0.0 | Thấp (<0.1) |
| 96 | 2 | Uyển Thành | Lưu Lâm | 146 | 0 | Binh pháp tôn tử (Orange - Sách) | 2 | 6 | 0 | 0.02 | 0.0 | Thấp (<0.1) |
| 97 | 2 | Quốc Hưng | Đằng Khôi | 157 | 0 | Vương giả hồn (Orange - Ấn) | 6 | 6 | 0 | 0.012 | 0.0 | Thấp (<0.1) |
| 98 | 2 | Quốc Hưng | Phan Trạch | 158 | 0 | Hỗn nguyên khải (Orange - Giáp) | 3 | 6 | 0 | 0.012 | 0.0 | Thấp (<0.1) |
