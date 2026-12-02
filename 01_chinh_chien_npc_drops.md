# 01. Tỉ lệ rớt trang bị & binh hồn khi Chinh Chiến (đánh NPC)

## Tổng quan
- **Tổng NPC thường hợp lệ**: `835` (`34` slot còn lại là `NpcGroupInfo` Quân Đoàn)
- **Tổng NPC có drop**: `108` (`Trang bị`: `98`, `Binh hồn`: `10`, `itemR1`: `0`)
- **Quân Đoàn (`NpcGroupInfo` - `34` QĐ)**: Toàn bộ `34/34` Quân Đoàn đều có rơi đồ ở Boss QĐ: slot chính `itemReward` (`Trang bị`: `26`, `Linh Thú id=-20`: `6`, `Binh Hồn id=-10`: `2`) và slot song song `itemR1` (`Linh Thú id=-20`: `7` QĐ map Lv.121–131 rớt đồng thời cả Trang bị lẫn Linh Thú).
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

## Bảng tỉ lệ rớt đồ Quân Đoàn (`34` Quân Đoàn — `NpcGroupInfo`)

- **Cơ chế dữ liệu**: Mỗi Quân Đoàn là một `NpcGroupInfo` kế thừa `NpcTeamInfo` (dùng lệnh `TanCongQuanDoanNpc`), chứa phần thưởng chính `itemReward`, phần thưởng phụ song song `itemR1` (tính độc lập khi roll thưởng Boss QĐ), và danh sách tướng con `group.list` (`subTeams`).
- **Mã đặc biệt trong `ItemReward`**: `id = -10` là **Binh Hồn** (*Tà Sơn quân đoàn*, *Đức Quảng quân đoàn*: `percent = 0.5` / `50%`, `percentBonus = 10.0`); `id = -20` là **Linh Thú** (`listDataLt[type][phamChat - 3][0]`).
- **13 Quân Đoàn rớt Linh Thú**:
  - **`7` QĐ rớt SONG SONG cả Trang Bị (`itemReward`) lẫn Linh Thú (`itemR1`, `percent = 0.05` / `5%`)**: *Kiếm Các*, *Hán Thủy*, *Nhu Tu Khẩu* (Linh Thú VũKhí Vàng, `valBase=180`), *Thành Đô*, *Hứa Xương*, *Kiến Nghiệp* (Linh Thú Giáp Vàng, `valBase=120`), và *Tam Quốc quân đoàn* (Linh Thú VũKhí Đỏ, `valBase=220`).
  - **`6` QĐ rớt Linh Thú ở slot chính `itemReward` (`pc = Đỏ`)**: *Hải Lạp Nhĩ*, *Giang Lâm* (Giáp Đỏ `valBase=140`, `0.05`), *Bạch Thành*, *Uyển Thành* (PhiPhong Đỏ `valBase=340`, `0.05`), *Xích Phong*, *Quốc Hưng* (Mũ Đỏ `valBase=75`, `0.03`).

| # | Area | Map (Lane) | Tên Quân Đoàn | Lv | TV tối đa | Liên thắng | Vật phẩm Boss (`itemReward`) | Loại | `percent` | `percentBonus` | Drop thêm (`itemR1`) | Tướng con trong QĐ có drop |
|---:|---:|---|---|---:|---:|---:|---|---|---:|---:|---|---|
| 1 | 0 | Đổng Trác | Đổng Trác Quân Đoàn | 21 | 3 | 3 | Atula (Green (Lục) - VũKhí) | TrangBị | 0.25 | 0.0 | — | Đổng Man: Kim lệ ngọc chùy (Green (Lục) - VũKhí) (`0.16`) |
| 2 | 0 | Công Tôn Toản | Công Tôn Toản quân đoàn | 31 | 4 | 3 | Tam tiêm đao (Blue (Lam) - VũKhí) | TrangBị | 0.11 | 0.0 | — | Công Tôn Kỷ: Ngư lân thiết giáp (Green (Lục) - Giáp) (`0.22`); Quan Tĩnh: Thất tinh kiếm (Green (Lục) - VũKhí) (`0.2`) |
| 3 | 0 | Tiểu Thế Lực | Tiểu Thế Lực quân đoàn | 31 | 4 | 3 | Huyễn hùng giáp (Blue (Lam) - Giáp) | TrangBị | 0.11 | 0.0 | — | Vương Lãng: Kim lâu y (Green (Lục) - Giáp) (`0.12`) |
| 4 | 0 | Viên Thuật | Viên Thuật quân đoàn | 41 | 4 | 3 | Hoa linh đao (Blue (Lam) - VũKhí) | TrangBị | 0.15 | 0.0 | — | Slot #4: Ác kỳ kinh (White (Trắng) - Sách) (`0.2`); Slot #5: Thiết tỏa giáp (Green (Lục) - Giáp) (`0.15`); Slot #6: Xích xà thương (Yellow (Vàng) - VũKhí) (`0.05`) |
| 5 | 0 | Trương Lỗ | Trương Lỗ quân đoàn | 41 | 4 | 3 | hoàng kim giáp (Blue (Lam) - Giáp) | TrangBị | 0.16 | 0.0 | — | Trương Phú: Tây thục địa hình đồ (Green (Lục) - Sách) (`0.2`); Thân Đam: Tật phong khải (Blue (Lam) - Giáp) (`0.1`) |
| 6 | 0 | Lưu Biểu | Lưu Biểu quân đoàn | 51 | 5 | 3 | Chu tước khải (Yellow (Vàng) - Giáp) | TrangBị | 0.13 | 0.0 | — | Slot #5: Luân cân (White (Trắng) - Mũ) (`0.2`); Slot #8: Phong vân văn sĩ (Green (Lục) - Mũ) (`0.05`) |
| 7 | 0 | Nghiêm Bạch Hổ | Nghiêm Bạch Hổ quân đoàn | 51 | 5 | 3 | Kỳ lân cung (Yellow (Vàng) - VũKhí) | TrangBị | 0.15 | 0.0 | — | Slot #5: Bình man chỉ chưởng (Green (Lục) - Sách) (`0.2`); Slot #7: Bách hồn đao (Green (Lục) - VũKhí) (`0.25`); Slot #8: Liễu diệp thương (Blue (Lam) - VũKhí) (`0.14`) |
| 8 | 0 | Lưu Chương | Lưu Chương quân đoàn | 61 | 5 | 4 | Quán thạch phủ (Red (Đỏ) - VũKhí) | TrangBị | 0.06 | 0.0 | — | Slot #8: Bạch ngân sư tử (Yellow (Vàng) - Giáp) (`0.1`) |
| 9 | 0 | Mã Đằng | Mã Đằng quân đoàn | 71 | 5 | 4 | Huyền thiết thương (Red (Đỏ) - VũKhí) | TrangBị | 0.08 | 0.0 | — | Thành Công Anh: Long tuyền kiếm (Green (Lục) - VũKhí) (`0.25`); Diêm Hành: Tử nhuyễn thương (Blue (Lam) - VũKhí) (`0.2`); Lý Kham: Đoạn hồn thương (Yellow (Vàng) - VũKhí) (`0.06`); Mã Hưu: Quán thạch phủ (Red (Đỏ) - VũKhí) (`0.04`) |
| 10 | 0 | Mạch Hoạch | Mạch Hoạch quân đoàn | 81 | 5 | 4 | Bàn cổ phủ (Red (Đỏ) - VũKhí) | TrangBị | 0.1 | 0.0 | — | Đổng Trà Na: Ngân diệp khải (Yellow (Vàng) - Giáp) (`0.12`); Đái Lai Động Chúa: Trúc khải giáp (Blue (Lam) - Giáp) (`0.2`); Mộc Lộc Đại Vương: Lệ cô đóa (Red (Đỏ) - VũKhí) (`0.06`); Mạnh Tiết: Ngọc tâm quan (Blue (Lam) - Mũ) (`0.045`) |
| 11 | 0 | Viên Thiệu | Viên Thiệu quân đoàn | 91 | 5 | 4 | Chân bá đạo kiếm (Purple (Tím) - VũKhí) | TrangBị | 0.075 | 0.0 | — | Slot #4: Trúc khải giáp (Blue (Lam) - Giáp) (`0.2`); Slot #8: Đoạn thủy (Red (Đỏ) - VũKhí) (`0.07`); Slot #10: Lục hỏa giáp (Red (Đỏ) - Giáp) (`0.03`) |
| 12 | 0 | Lữ Bố | Lữ Bố quân đoàn | 101 | 5 | 4 | Phương thiên họa kích (Purple (Tím) - VũKhí) | TrangBị | 0.085 | 0.0 | — | Slot #3: Lang vương khải (Blue (Lam) - Giáp) (`0.22`); Slot #6: Diễm hồn khải (Yellow (Vàng) - Giáp) (`0.13`); Slot #9: Bàn long thương (Red (Đỏ) - VũKhí) (`0.08`); Slot #11: Ngũ long khải (Red (Đỏ) - Giáp) (`0.035`) |
| 13 | 0 | Ngụy Quốc | Chư Hầu quân đoàn | 106 | 5 | 4 | Chân bá đạo kiếm (Purple (Tím) - VũKhí) | TrangBị | 0.085 | 0.0 | — | Slot #11: Phượng sĩ giáp (Yellow (Vàng) - Giáp) (`0.14`); Slot #12: Ngũ long khải (Red (Đỏ) - Giáp) (`0.04`) |
| 14 | 0 | Thục Quốc | Đông Hán quân đoàn | 111 | 5 | 4 | Hoàng long phi (Yellow (Vàng) - Ấn) | TrangBị | 0.08 | 0.0 | — | Slot #12: Ngũ long khải (Red (Đỏ) - Giáp) (`0.05`) |
| 15 | 0 | Ngô Quốc | Ngô Quốc quân đoàn | 111 | 5 | 3 | Hoàng kỳ lân (Yellow (Vàng) - Ấn) | TrangBị | 0.1 | 0.0 | — | Slot #7: Thất bảo khải (Red (Đỏ) - Giáp) (`0.06`); Slot #8: Cửu vân quan (Yellow (Vàng) - Mũ) (`0.1`); Slot #9: Ỷ thiên kiếm (Purple (Tím) - VũKhí) (`0.07`) |
| 16 | 0 | Quan Độ | Quan Độ quân đoàn | 111 | 6 | 3 | Hoàng quân vương (Yellow (Vàng) - Ấn) | TrangBị | 0.12 | 0.0 | — | Slot #7: Thủy linh khải (Red (Đỏ) - Giáp) (`0.07`); Slot #8: Gia cát cân (Yellow (Vàng) - Mũ) (`0.11`); Slot #9: Cổ đĩnh đao (Purple (Tím) - VũKhí) (`0.08`) |
| 17 | 0 | Xích Bích | Xích Bích quân đoàn | 111 | 6 | 3 | Hoàng bá vương (Yellow (Vàng) - Ấn) | TrangBị | 0.14 | 0.0 | — | Slot #7: Hổ bì khôi (Yellow (Vàng) - Mũ) (`0.12`); Slot #8: Sư hoàng khải (Red (Đỏ) - Giáp) (`0.08`); Slot #9: Song cổ kiếm (Purple (Tím) - VũKhí) (`0.09`) |
| 18 | 0 | Kiếm Các | Kiếm Các quân đoàn | 121 | 6 | 2 | Lục hỏa giáp (Red (Đỏ) - Giáp) | TrangBị | 0.1 | 0.0 | Linh Thú VũKhí (Yellow (Vàng), valBase=180) (`0.05` — Thấp (<0.1)) | Lý Phúc: Long diễm thương (Red (Đỏ) - VũKhí) (`0.15`); Lôi Đồng: Thất bảo khải (Red (Đỏ) - Giáp) (`0.1`) |
| 19 | 0 | Hán Thủy | Hán Thủy quân đoàn | 121 | 6 | 2 | Ngũ long khải (Red (Đỏ) - Giáp) | TrangBị | 0.1 | 0.0 | Linh Thú VũKhí (Yellow (Vàng), valBase=180) (`0.05` — Thấp (<0.1)) | Văn Sính: Long diễm thương (Red (Đỏ) - VũKhí) (`0.15`); Giả Sung: Ỷ thiên kiếm (Purple (Tím) - VũKhí) (`0.09`) |
| 20 | 0 | Nhu Tu Khẩu | Nhu Tu Khẩu quân đoàn | 121 | 6 | 2 | Thất bảo khải (Red (Đỏ) - Giáp) | TrangBị | 0.1 | 0.0 | Linh Thú VũKhí (Yellow (Vàng), valBase=180) (`0.05` — Thấp (<0.1)) | Toàn Tự: Thủy linh khải (Red (Đỏ) - Giáp) (`0.1`); Lữ Đại: Cổ đĩnh đao (Purple (Tím) - VũKhí) (`0.09`) |
| 21 | 0 | Thành Đô | Thành Đô quân đoàn | 125 | 6 | 3 | Ma lân khải (Purple (Tím) - Giáp) | TrangBị | 0.05 | 0.0 | Linh Thú Giáp (Yellow (Vàng), valBase=120) (`0.05` — Thấp (<0.1)) | Vương Bình: Bá vương thương (Red (Đỏ) - VũKhí) (`0.15`); Hướng Lãng: Thủy linh khải (Red (Đỏ) - Giáp) (`0.11`) |
| 22 | 0 | Hứa Xương | Hứa Xương quân đoàn | 125 | 6 | 3 | Ma lân khải (Purple (Tím) - Giáp) | TrangBị | 0.05 | 0.0 | Linh Thú Giáp (Yellow (Vàng), valBase=120) (`0.05` — Thấp (<0.1)) | Nhạc Lâm: Hắc phượng tường (Blue (Lam) - Ấn) (`0.05`); Tào Chương: Thanh hồng kiếm (Red (Đỏ) - VũKhí) (`0.17`) |
| 23 | 0 | Kiến Nghiệp | Kiến Nghiệp quân đoàn | 125 | 6 | 3 | Ma lân khải (Purple (Tím) - Giáp) | TrangBị | 0.05 | 0.0 | Linh Thú Giáp (Yellow (Vàng), valBase=120) (`0.05` — Thấp (<0.1)) | Thái Sử Từ: Thất bảo khải (Red (Đỏ) - Giáp) (`0.12`); Bộ Chất: Cửu vân quan (Yellow (Vàng) - Mũ) (`0.03`) |
| 24 | 0 | Tam Quốc Quần Anh | Tam Quốc quân đoàn | 131 | 6 | 4 | Thiên Chiếu Thư (Purple (Tím) - Sách) | TrangBị | 0.05 | 0.0 | Linh Thú VũKhí (Red (Đỏ), valBase=220) (`0.05` — Thấp (<0.1)) | Sách Pháp Lưu: Long lân khải (Purple (Tím) - Giáp) (`0.03`); Cơ Giới Lưu: Sĩ Hỏa Phượng (Purple (Tím) - Ngựa) (`0.05`); Chiến Pháp Lưu: Phá thiên chùy (Orange (Cam) - VũKhí) (`0.025`) |
| 25 | 1 | Hải Lạp Nhĩ | Hải Lạp Nhĩ quân đoàn | 141 | 6 | 3 | Linh Thú Giáp (Red (Đỏ), valBase=140) | LinhThú | 0.05 | 0.0 | — | Bộ Lục Cô Xiển: Phỉ thúy lộc (Purple (Tím) - Ấn) (`0.025`); Thổ Hề Siêu: Mị ảnh chi giáp (Purple (Tím) - Giáp) (`0.03`) |
| 26 | 1 | Tà Sơn | Tà Sơn quân đoàn | 147 | 6 | 2 | Binh Hồn (Lam) | BinhHồn | 0.5 | 10.0 | — | Kiến Đạt: Binh Hồn (Trắng) (`0.35`+`5.0`); Kha Na: Binh Hồn (Trắng) (`0.4`+`5.0`); Sa Nhân Hòa: Binh Hồn (Trắng) (`0.4`+`5.0`) |
| 27 | 1 | Bạch Thành | Bạch Thành quân đoàn | 157 | 6 | 3 | Linh Thú PhiPhong (Red (Đỏ), valBase=340) | LinhThú | 0.05 | 0.0 | — | Khâu Mặc Lăng Khải: Thần dụ vũ (Orange (Cam) - PhiPhong) (`0.015`); Khâu Mặc Lăng Kiệt: Hải trĩ (Orange (Cam) - Ngựa) (`0.02`) |
| 28 | 1 | Cát Mộc Nãi | Cát Mộc Nãi quân đoàn | 156 | 6 | 2 | Song long phù (Purple (Tím) - Ấn) | TrangBị | 0.04 | 0.0 | — | Quế Thạch: Binh Hồn (Trắng) (`0.35`+`8.0`); Dương Du: Binh Hồn (Trắng) (`0.4`+`8.0`) |
| 29 | 1 | Xích Phong | Xích Phong quân đoàn | 167 | 6 | 3 | Linh Thú Mũ (Red (Đỏ), valBase=75) | LinhThú | 0.03 | 0.0 | — | Hạ Lại Thành: Vương giả hồn (Orange (Cam) - Ấn) (`0.012`); Hạ Lại Gia: Liệt diễm quan (Orange (Cam) - Mũ) (`0.012`) |
| 30 | 2 | Giang Lâm | Giang Lâm quân đoàn | 141 | 6 | 3 | Linh Thú Giáp (Red (Đỏ), valBase=140) | LinhThú | 0.05 | 0.0 | — | Tổ Sơn: Phỉ thúy lộc (Purple (Tím) - Ấn) (`0.025`); Vu Khiêm: Điệp vũ ô dương (Purple (Tím) - PhiPhong) (`0.05`) |
| 31 | 2 | Đức Quảng | Đức Quảng quân đoàn | 141 | 6 | 2 | Binh Hồn (Lam) | BinhHồn | 0.5 | 10.0 | — | Triệu Dương: Binh Hồn (Trắng) (`0.35`+`5.0`); Tăng Siêu: Binh Hồn (Trắng) (`0.4`+`5.0`); Trịnh Thắng: Binh Hồn (Trắng) (`0.4`+`5.0`) |
| 32 | 2 | Uyển Thành | Uyển Thành quân đoàn | 149 | 6 | 3 | Linh Thú PhiPhong (Red (Đỏ), valBase=340) | LinhThú | 0.05 | 0.0 | — | Lưu Cương: Diệu Quang Quan (Purple (Tím) - Mũ) (`0.02`); Lưu Lâm: Binh pháp tôn tử (Orange (Cam) - Sách) (`0.02`) |
| 33 | 2 | Tần Châu | Tần Châu quân đoàn | 151 | 6 | 2 | Song long phù (Purple (Tím) - Ấn) | TrangBị | 0.04 | 0.0 | — | Đoàn Kim: Binh Hồn (Trắng) (`0.35`+`8.0`); Triệu Hiên: Binh Hồn (Trắng) (`0.4`+`8.0`) |
| 34 | 2 | Quốc Hưng | Quốc Hưng quân đoàn | 161 | 6 | 3 | Linh Thú Mũ (Red (Đỏ), valBase=75) | LinhThú | 0.03 | 0.0 | — | Đằng Khôi: Vương giả hồn (Orange (Cam) - Ấn) (`0.012`); Phan Trạch: Hỗn nguyên khải (Orange (Cam) - Giáp) (`0.012`) |
