# 08. Binh chủng, Đòn đánh, Kỹ năng & Nâng binh

## Tổng quan số lượng
- **Chi phí nâng binh (`priceNangBinh`)**: `[100, 200, 500, 1000, 2000, 3000, 4000, 5000, 10000]`
- **Enum `NangBinhType`**: `113` loại (`0..112`)
- **`dataGame_binhChungs`**: `118` | **`binhChungs_sharedassets`**: `117`
- **`dataGame_donDanhs`**: `74` | **`dataGame_kyNangs`**: `55` | **`attacks_sharedassets`**: `126`

## Bảng chi phí `priceNangBinh`

| Bậc | Giá |
|---:|---:|
| 1 | 100 |
| 2 | 200 |
| 3 | 500 |
| 4 | 1,000 |
| 5 | 2,000 |
| 6 | 3,000 |
| 7 | 4,000 |
| 8 | 5,000 |
| 9 | 10,000 |

## Bảng Enum `NangBinhType` (`0..112`)

| ID | Tên | ID | Tên | ID | Tên |
|---:|---|---:|---|---:|---|
| 0 | `None` | 38 | `StKhinhBinh` | 76 | `Defend` |
| 1 | `St` | 39 | `St_PhiaSau` | 77 | `GiamStVat_Aoe` |
| 2 | `StKy` | 40 | `Fire_TangSt_HpC0` | 78 | `GiamStPhep_Aoe` |
| 3 | `StBo` | 41 | `Fire_TangSt` | 79 | `GiamStMuu_Aoe` |
| 4 | `StMuu` | 42 | `St_PhiaSau_FireX2` | 80 | `Toxic_Hoimau` |
| 5 | `StCung` | 43 | `Fire` | 81 | `Stun_Die` |
| 6 | `StThuan` | 44 | `Toxic` | 82 | `Shield_White` |
| 7 | `StXe` | 45 | `BonusD_BonusK` | 83 | `MaxEnergy` |
| 8 | `StNam` | 46 | `BuffEnergyTT` | 84 | `KhongChe_HpLoss` |
| 9 | `MinhMan` | 47 | `BuffNo` | 85 | `KienDinh_Aoe` |
| 10 | `KhongChe` | 48 | `StCanChien` | 86 | `TucTri_Aoe` |
| 11 | `NoDau` | 49 | `StHoTro` | 87 | `BaoKich_Aoe` |
| 12 | `HoiNo` | 50 | `ChongDo_LinhMat` | 88 | `NeTranh_Aoe` |
| 13 | `TangNo` | 51 | `BuffSt_Vertical` | 89 | `ChinhXac_Aoe` |
| 14 | `HutMau` | 52 | `St_LinhMatB` | 90 | `StLienTuc_Stun` |
| 15 | `HoiMau` | 53 | `AutoFire` | 91 | `KyNangLienTuc_CurrentHp` |
| 16 | `PhanSt` | 54 | `BuffPercentNo` | 92 | `St_Chuan_HpMax` |
| 17 | `BaoKich` | 55 | `St_E_Die` | 93 | `VuDieuThaoNguyen` |
| 18 | `ChinhXac` | 56 | `HoiSinh` | 94 | `ThuyMac` |
| 19 | `NeTranh` | 57 | `St_All` | 95 | `GiamSt_Aoe_GiamDan` |
| 20 | `PhanKich` | 58 | `NumTarget` | 96 | `Hoimau_Aoe_St` |
| 21 | `ChongDo` | 59 | `St_All_GioiTinh` | 97 | `DaoNho` |
| 22 | `Linh` | 60 | `St_All_Nu` | 98 | `NoiTai_QuanY` |
| 23 | `TucTri` | 61 | `Toxic_St` | 99 | `Linh_ItemDmg` |
| 24 | `Xuyen` | 62 | `Stun_HoiHpMax` | 100 | `Attack_GiamNo` |
| 25 | `StBinh` | 63 | `LoopAttack` | 101 | `Attack_GiamNo_Aoe` |
| 26 | `ChongDo_BoBinh` | 64 | `St_Noitai` | 102 | `Miss_stun` |
| 27 | `St_ChenhLechHp` | 65 | `St_Neft` | 103 | `HieuUng_TangNo` |
| 28 | `StBao` | 66 | `CuongCong_LuuBi` | 104 | `BuffSt_Aoe_Kill` |
| 29 | `HieuUngSt` | 67 | `St_Aoe_HpLose` | 105 | `Kill_KhienTQ` |
| 30 | `NhanSt_Stun` | 68 | `TuThan` | 106 | `BaoKich_StChuan` |
| 31 | `KienDinh` | 69 | `St_Move_A` | 107 | `Stun_Hp_Hp` |
| 32 | `BenBi` | 70 | `ChongDo_Aoe` | 108 | `AmDuong_Shield_White` |
| 33 | `Stun_TangSt` | 71 | `St_Aoe_HpCurrent` | 109 | `St_Hp_Lose` |
| 34 | `GiamStVat` | 72 | `TuThan_Aoe` | 110 | `DeoDai` |
| 35 | `GiamStPhep` | 73 | `Shield_White_Aoe` | 111 | `St_Main` |
| 36 | `GiamStMuu` | 74 | `Xoa_Buff` | 112 | `Buff_HpLose` |
| 37 | `StTrongBinh` | 75 | `Xoa_Debuff` |  |  |

## Danh sách Binh chủng trong `DataGame` (`118` mục)

| # | Tên | Viết tắt | `pid` | Damage | FixDmg | Defend | Health | Crit | Né | Phản | KiênĐịnh | ChínhXác | BềnBỉ | Nộ (đầu/max) | Đòn/KỹNăng | Base (Dmg/HP/Def) | Nâng binh |
|---:|---|---|---:|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| 0 | Bàn Thạch Giáp Xa | BT | 6032 | [30, 0, 0] | 100 | [105, 100, 105] | 96 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/0 | [96, 0, 0]/139/[32, 50, 10] | Linh:10; GiamStVat_Aoe:20; GiamStPhep_Aoe:20; ChongDo_Aoe:20 + GiamSt_Aoe_GiamDan:50 |
| 1 | Bàn Thạch Trọng Bộ | BT | 6086 | [77, 150, 0] | 100 | [93, 87, 83] | 101 | 0 | 0 | 0 | 100 | 0 | 0 | 0/100 | 0/42 | [123, 124, 0]/163/[60, 64, 40] |  |
| 2 | Bạch Long Kỵ | BL | 6087 | [90, 300, 0] | 100 | [84, 88, 87] | 91 | 50 | 70 | 0 | 0 | 0 | 0 | 0/100 | 0/1 | [114, 125, 0]/142/[37, 51, 18] |  |
| 3 | Bạt Thụ Đầu Trịch | BT | 6089 | [101, 480, 0] | 100 | [86, 92, 84] | 99 | 185 | 0 | 60 | 0 | 0 | 0 | 0/100 | 0/7 | [130, 127, 0]/163/[44, 46, 22] |  |
| 4 | Chiến Cung Kỵ | CC | 6090 | [96, 500, 0] | 100 | [87, 82, 99] | 92 | 100 | 125 | 0 | 0 | 0 | 0 | 0/100 | 0/7 | [102, 113, 0]/162/[43, 60, 18] |  |
| 5 | Chiến Cổ Đội | CC | 6050 | [0, 0, 0] | 100 | [87, 94, 92] | 98 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 23/0 | [0, 0, 0]/141/[40, 50, 20] | BuffNo:5 + BuffNo:-5; Linh:5 + StMuu:-10; BuffNo:5 + BuffNo:-5; BuffNo:6 + ChongDo_LinhMat:1 |
| 6 | Chiến Tượng | CT | 6091 | [88, 275, 0] | 100 | [93, 83, 82] | 101 | 50 | 0 | 200 | 0 | 0 | 0 | 0/100 | 0/25 | [100, 110, 0]/161/[56, 66, 22] |  |
| 7 | Cự Hình Thiết Chùy Xa | CH | 6035 | [105, 0, 0] | 100 | [95, 97, 92] | 99 | 125 | 0 | 0 | 0 | 100 | 0 | 0/0 | 39/0 | [105, 0, 0]/141/[38, 50, 21] |  |
| 8 | Cự Thụ Tiễn Tháp Xa | CT | 6034 | [97, 0, 0] | 100 | [82, 87, 93] | 91 | 450 | 0 | 0 | 0 | 200 | 0 | 0/0 | 0/0 | [122, 0, 0]/158/[46, 54, 22] | St:15; BaoKich_Aoe:10 + ChinhXac:5; StBinh:15 + Xuyen:5; StBao:50 + BaoKich_StChuan:25 |
| 9 | Cự Thuẫn Trọng Bộ | CT | 6124 | [95, 115, 0] | 0 | [100, 100, 100] | 130 | 0 | 0 | 10 | 0 | 0 | 0 | 0/100 | 0/25 | []/0/[] |  |
| 10 | Hoàng Kim Liên Nỏ | HK | 6103 | [98, 400, 0] | 100 | [94, 91, 91] | 94 | 70 | 50 | 50 | 50 | 0 | 0 | 0/100 | 0/23 | [122, 124, 0]/144/[47, 57, 17] |  |
| 11 | Hoàng Kim Trọng Bộ | HK | 6104 | [85, 0, 0] | 100 | [95, 90, 97] | 102 | 125 | -100 | 50 | 25 | 0 | 0 | 0/300 | 0/12 | [129, 0, 0]/161/[46, 49, 40] | KienDinh_Aoe:10; StCung:-15 + StCanChien:-15; TangNo:10 + Linh:10; GiamStMuu_Aoe:10 + St_Move_A:10 |
| 12 | Hắc Thạch Trọng Kỵ | HT | 6105 | [95, 120, 0] | 100 | [90, 91, 92] | 103 | 0 | 50 | 50 | 0 | 0 | 100 | 0/100 | 0/32 | [116, 118, 0]/161/[48, 50, 22] | StBinh:-15; St:-30 + St_Neft:-60; HoiMau:30 + Linh:5; St_All:-15 + CuongCong_LuuBi:30 |
| 13 | Hỏa Kế Sách Sĩ | HK | 6055 | [0, 0, 335] | 100 | [92, 92, 89] | 95 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 18/0 | [0, 0, 20]/148/[42, 46, 29] |  |
| 14 | Hỏa Ngưu Trận | HN | 6037 | [61, 0, 0] | 100 | [94, 92, 90] | 99 | 125 | 0 | 50 | 0 | 0 | 100 | 0/0 | 2/0 | [123, 0, 0]/163/[45, 57, 29] | StBinh:10; Fire:15 + StBo:15; Linh:25; St:15 + St_ChenhLechHp:100 |
| 15 | Hống Trư Kỵ | HT | 6107 | [101, 605, 0] | 100 | [93, 90, 90] | 97 | 75 | 50 | 50 | 0 | 0 | 0 | 0/100 | 0/3 | [128, 131, 0]/168/[51, 58, 25] | St:15; StXe:-15 + GiamStVat:15; ChinhXac:15 + BaoKich:10; Linh:30 + St_Chuan_HpMax:30 |
| 16 | Hồng Thủy Sách Sĩ | HT | 6056 | [0, 0, 270] | 0 | [91, 87, 85] | 91 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 30/0 | [0, 0, 24]/147/[46, 58, 31] | St:15; St:-10 + StKy:-15; MinhMan:15 + Linh:5; Xuyen:10 + BuffSt_Vertical:35 |
| 17 | Bàn Thạch Giáp Xa |  | 6125 | [70, 0, 0] | 0 | [130, 90, 80] | 105 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/0 | []/0/[] |  |
| 18 | Khảm Đao Kỵ | KĐ | 6110 | [101, 600, 0] | 100 | [90, 87, 84] | 96 | 200 | 130 | 0 | 0 | 0 | 0 | 0/100 | 0/20 | [102, 158, 0]/159/[56, 46, 22] | St:15; St:-10 + HutMau:10; StBao:15 + ChinhXac:10; Xuyen:10 + KyNangLienTuc_CurrentHp:50 |
| 19 | Kinh Cức Thuật Sĩ | KC | 6059 | [0, 0, 0] | 100 | [85, 83, 87] | 98 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 34/0 | [0, 0, 0]/156/[42, 58, 32] | MinhMan:10; GiamStVat:15 + Linh:5; Toxic_Hoimau:25; St:-10 + Toxic_St:-50 |
| 20 | Kích Độc Phiêu Binh | KĐ | 6112 | [93, 550, 0] | 100 | [89, 91, 98] | 101 | 190 | 60 | 60 | 0 | 0 | 0 | 0/50 | 46/27 | [105, 146, 0]/151/[44, 56, 31] |  |
| 21 | Liệt Hỏa Kỵ | LH | 6116 | [95, 350, 0] | 100 | [89, 91, 89] | 91 | 0 | 170 | 0 | 0 | 0 | 0 | 0/100 | 0/17 | [118, 118, 0]/148/[44, 47, 23] |  |
| 22 | Liệt Hỏa Nỗ Pháo | LH | 6038 | [93, 0, 0] | 100 | [88, 89, 90] | 92 | 125 | 0 | 0 | 0 | 0 | 0 | 0/0 | 3/0 | [114, 0, 0]/132/[36, 43, 17] | St:15; StKhinhBinh:15 + GiamStPhep:15; BaoKich_Aoe:10 + ChinhXac:10; St:20 + Fire_TangSt:80 |
| 23 | Liệt Nhật Thuật Sĩ | LN | 6061 | [0, 0, 0] | 100 | [88, 86, 89] | 89 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 25/0 | [0, 0, 0]/143/[41, 40, 23] | KhongChe:10; St:-10; MinhMan:10; KhongChe:20 + Stun_HoiHpMax:10 |
| 24 | Lôi Thần Sách Sĩ | LT | 6063 | [0, 0, 210] | 100 | [90, 97, 93] | 100 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 19/0 | [0, 0, 24]/163/[53, 61, 40] | KhongChe:15 + Linh:5; TucTri:15 + Linh:5; MinhMan:15 + Linh:5; St:30 + NhanSt_Stun:15 |
| 25 | Lôi Điện Kỵ | LĐ | 6119 | [92, 205, 0] | 100 | [85, 87, 90] | 90 | 0 | 175 | 0 | 0 | 0 | 0 | 0/100 | 0/29 | [118, 118, 0]/146/[43, 47, 30] | St:10 + HoiNo:25; St:10 + HoiNo:25; St:10 + HoiNo:25; KhongChe:50 + HoiNo:25 |
| 26 | Lăng Ba Ảnh Tử Phiêu | LB | 6121 | [102, 385, 0] | 100 | [92, 87, 87] | 102 | 240 | 70 | 50 | 0 | 0 | 0 | 0/50 | 0/5 | [124, 127, 0]/154/[41, 54, 34] |  |
| 27 | Lương Thảo Đội | LT | 6064 | [0, 0, 68] | 100 | [93, 88, 91] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 26/0 | [0, 0, 30]/140/[58, 66, 24] | StBinh:-15; ChongDo_Aoe:20; St:-15; HoiMau:30 + Shield_White_Aoe:1 |
| 28 | Lạc Thạch Sách Sĩ | LT | 6065 | [0, 0, 185] | 100 | [87, 90, 89] | 91 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 33/0 | [0, 0, 35]/130/[46, 57, 30] | StBinh:10; StCanChien:15 + StCanChien:-15; MinhMan:15 + ChinhXac:10; St:30 + Xuyen:10 |
| 29 | Lục Lâm Dã Chiến | LL | 6123 | [103, 420, 0] | 100 | [95, 88, 100] | 102 | 0 | 0 | 80 | 0 | 0 | 0 | 0/100 | 0/15 | [112, 156, 0]/177/[55, 58, 27] | St:15; StBinh:-15 + Linh:5; KienDinh:30 + Xuyen:5; St:30 + Hoimau_Aoe_St:50 |
| 30 | Nguyên Nhung Nỗ | NN | 6039 | [88, 0, 0] | 100 | [95, 100, 106] | 99 | 150 | 0 | 0 | 0 | 100 | 0 | 0/0 | 57/0 | [110, 0, 0]/135/[38, 66, 18] | St:15; GiamStPhep:15 + HutMau:10; KienDinh:15 + ChinhXac:15; St:-15 + St_Noitai:15 |
| 31 | Phong Thần Sách Sĩ | PT | 6126 | [0, 0, 250] | 0 | [100, 100, 100] | 113 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 22/0 | []/0/[] |  |
| 32 | Phích lịch chiến kỵ | PL | 6129 | [84, 265, 0] | 100 | [86, 88, 84] | 110 | 50 | 100 | 0 | 0 | 0 | 0 | 0/100 | 0/10 | [151, 159, 0]/168/[40, 66, 22] | St:10; NeTranh:10 + Linh:5; BaoKich:10 + ChinhXac:10; St:30 + Toxic:30 |
| 33 | Quân Lạc Đội | QL | 6068 | [0, 0, 0] | 100 | [92, 94, 90] | 101 | 0 | 0 | 0 | 20 | 0 | 0 | 0/0 | 27/0 | [0, 0, 0]/142/[51, 49, 25] | BuffNo:5; Linh:5 + StXe:-15; BuffNo:5; St:-20 + St_E_Die:-10 |
| 34 | Thanh Phong Sách Sĩ | TP | 6071 | [0, 0, 290] | 100 | [90, 91, 90] | 97 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 17/0 | [0, 0, 21]/150/[42, 50, 26] |  |
| 35 | Thiên Lôi Oanh | TL | 6045 | [95, 0, 0] | 100 | [90, 89, 98] | 102 | 0 | 0 | 40 | 0 | 0 | 0 | 0/0 | 5/0 | [100, 0, 0]/166/[48, 54, 24] | St:15; GiamStVat:15 + ChongDo:15; ChinhXac:20 + Linh:10; KhongChe:60 + Stun_TangSt:60 |
| 36 | Thiết Chùy Trọng Bộ | TC | 6133 | [89, 595, 0] | 100 | [92, 90, 88] | 108 | 135 | 0 | 65 | 0 | 0 | 0 | 0/100 | 43/9 | [106, 133, 0]/140/[49, 56, 21] | St:10; StTrongBinh:25 + StBao:10; Xuyen:10 + Linh:10; St_Noitai:100 + St_Hp_Lose:-65 |
| 37 | Thủy Kế Sách Sĩ | TK | 6075 | [0, 0, 350] | 100 | [95, 96, 86] | 98 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 21/0 | [0, 0, 19]/136/[42, 46, 29] |  |
| 38 | Thủy Thần Sách Sĩ | TT | 6074 | [0, 0, 200] | 100 | [96, 96, 96] | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 24/0 | [0, 0, 30]/168/[63, 69, 45] | StBinh:10; StKy:15 + Xuyen:5; Linh:10 + MinhMan:5; St:10 + BonusD_BonusK:15 |
| 39 | Tử Thần Trọng Bộ | TT | 6143 | [93, 400, 0] | 100 | [100, 100, 100] | 105 | 150 | 0 | 60 | 0 | 0 | 0 | 0/100 | 50/28 | [50, 100, 25]/178/[61, 81, 31] | TuThan:1; St_Aoe_HpCurrent:-30; St_Aoe_HpLose:30; St_Noitai:-5 + TuThan_Aoe:1 |
| 40 | Tử Điện Kính Nỗ | TĐ | 6047 | [115, 380, 0] | 100 | [90, 90, 90] | 92 | 200 | 50 | 50 | 0 | 0 | 0 | 0/100 | 6/44 | [113, 126, 0]/143/[46, 48, 19] | HutMau:15 + ChinhXac:5; BaoKich_Aoe:15 + ChinhXac:5; Xuyen:15 + ChinhXac:5; St:30 + Kill_KhienTQ:1 |
| 41 | Tử Điện Thuật Sĩ | TĐ | 6078 | [0, 0, 260] | 100 | [84, 86, 90] | 97 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 48/0 | [0, 0, 19]/174/[41, 50, 20] | St:15; GiamStPhep_Aoe:15 + HutMau:15; Linh:15 + KienDinh:15; KhongChe_HpLoss:60 + Stun_Die:3 |
| 42 | U Linh Nỗ Pháo | UL | 6048 | [96, 0, 0] | 100 | [98, 95, 94] | 95 | 0 | 0 | 0 | 0 | 150 | 0 | 0/0 | 49/0 | [120, 0, 0]/143/[41, 38, 21] | St:15; Xuyen:10 + Toxic:15; ChinhXac:15 + HutMau:30; St:30 + Toxic_St:-50 |
| 43 | Vũ Cơ | VC | 6127 | [0, 0, 0] | 0 | [100, 100, 100] | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/0 | []/0/[] |  |
| 44 | Vũ Cơ | VC | 6081 | [0, 0, 0] | 100 | [80, 91, 83] | 83 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 28/0 | [0, 0, 0]/139/[44, 47, 21] | MinhMan:15; St_All_GioiTinh:-30; TangNo:15 + Linh:5; NumTarget:1 + St_All_Nu:20 |
| 45 | Y Liệu Đội | YL | 6082 | [0, 0, 81] | 100 | [89, 90, 88] | 93 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 29/0 | [0, 0, 25]/163/[44, 50, 34] | MinhMan:10 + Linh:5; KienDinh:15 + BenBi:15; HoiMau:20 + St:-10; StBinh:20 + HoiSinh:50 |
| 46 | Vũ Cơ | VC | 6128 | [0, 0, 0] | 0 | [100, 100, 100] | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 29/0 | []/0/[] |  |
| 47 | Đằng Giáp Binh | ĐG | 6148 | [82, 235, 0] | 100 | [97, 98, 97] | 102 | 50 | 0 | 0 | 20 | 0 | 0 | 0/100 | 0/33 | [117, 126, 0]/152/[48, 63, 31] | StBinh:-10; StMuu:15 + ChongDo_Aoe:10; Linh:10 + HieuUng_TangNo:50; StBinh:25 + Defend:-15 |
| 48 | Bộ Binh | BB | 6092 | [100, 0, 0] | 20 | [85, 85, 90] | 102 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/0 | [99, 0, 0]/150/[52, 44, 22] |  |
| 49 | Cung Binh | CB | 6093 | [95, 0, 0] | 120 | [90, 90, 100] | 95 | 76 | 0 | 43 | 0 | 0 | 0 | 0/0 | 0/0 | [101, 0, 0]/140/[47, 58, 26] |  |
| 50 | Cự Thuẫn Binh | CT | 6100 | [70, 210, 0] | 100 | [91, 89, 87] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/50 | 0/19 | [98, 103, 0]/158/[34, 51, 19] |  |
| 51 | Du Kích Kỵ | DK | 6101 | [96, 400, 0] | 100 | [86, 90, 91] | 94 | 200 | 140 | 50 | 0 | 0 | 0 | 0/50 | 0/41 | [115, 120, 0]/144/[40, 45, 24] |  |
| 52 | Hoàng Kim Kỵ | HK | 6102 | [90, 335, 0] | 100 | [88, 88, 88] | 99 | 0 | 50 | 0 | 50 | 0 | 0 | 0/50 | 0/16 | [117, 115, 0]/158/[46, 45, 30] |  |
| 53 | Khinh Bộ Binh | KB | 6109 | [91, 385, 0] | 100 | [86, 90, 89] | 94 | 0 | 150 | 50 | 0 | 0 | 0 | 0/100 | 0/36 | [107, 114, 0]/173/[43, 58, 24] |  |
| 54 | Kích Bộ Binh | KB | 6113 | [91, 485, 0] | 100 | [93, 82, 86] | 101 | 68 | 0 | 68 | 0 | 0 | 0 | 0/100 | 0/41 | [106, 107, 0]/153/[40, 61, 23] |  |
| 55 | Kính Nỗ Binh | KN | 6114 | [92, 460, 0] | 100 | [89, 82, 93] | 96 | 72 | 45 | 35 | 0 | 0 | 0 | 0/100 | 0/6 | [95, 126, 0]/141/[47, 53, 26] |  |
| 56 | Kỵ Binh | KB | 6096 | [90, 0, 0] | 120 | [88, 88, 88] | 97 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/0 | [96, 0, 0]/145/[48, 54, 23] |  |
| 57 | Liệt Hỏa Khinh Bộ | LH | 6115 | [97, 575, 0] | 100 | [90, 92, 90] | 104 | 90 | 150 | 50 | 0 | 0 | 0 | 0/50 | 0/22 | [98, 130, 0]/162/[46, 42, 22] |  |
| 58 | Liệt Hỏa Sách Sĩ | LH | 6060 | [0, 0, 240] | 100 | [92, 99, 96] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 16/0 | [0, 0, 18]/153/[42, 42, 35] | MinhMan:10; StCung:-15 + Linh:5; St:-15; St:20 + AutoFire:60 |
| 59 | Liệt Hỏa Trịch Mâu | LH | 6117 | [97, 410, 0] | 100 | [96, 92, 93] | 103 | 225 | 0 | 40 | 0 | 0 | 0 | 0/100 | 0/14 | [107, 124, 0]/156/[45, 50, 26] |  |
| 60 | Lôi Kích Thuật Sĩ | LK | 6062 | [0, 0, 500] | 100 | [82, 84, 93] | 93 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 35/0 | [0, 0, 25]/147/[43, 50, 30] |  |
| 61 | Lăng Ba Kỵ | LB | 6120 | [92, 420, 0] | 100 | [85, 86, 84] | 92 | 0 | 200 | 0 | 0 | 0 | 0 | 0/100 | 0/31 | [98, 105, 0]/148/[41, 41, 24] |  |
| 62 | Lưu Vân Cung Thủ | LV | 6122 | [102, 460, 0] | 100 | [88, 92, 101] | 88 | 120 | 50 | 80 | 0 | 0 | 0 | 0/50 | 0/2 | [103, 117, 0]/142/[49, 60, 18] |  |
| 63 | Nỗ Pháo Xa | NP | 6041 | [89, 0, 0] | 100 | [86, 99, 88] | 95 | 50 | 0 | 0 | 50 | 0 | 0 | 0/0 | 11/0 | [116, 0, 0]/151/[39, 55, 25] |  |
| 64 | Phiêu Tuyết Trường Cung | PT | 6130 | [96, 275, 0] | 100 | [89, 96, 85] | 95 | 100 | 0 | 75 | 0 | 0 | 0 | 0/100 | 0/37 | [98, 126, 0]/150/[45, 46, 20] | StBinh:15; StKhinhBinh:25 + StBo:25; NoDau:150; St:30 + Xoa_Buff:1 |
| 65 | Sư Tử Kỵ | ST | 6132 | [90, 440, 0] | 100 | [90, 89, 86] | 100 | 100 | 50 | 50 | 0 | 0 | 0 | 0/100 | 12/30 | [144, 150, 0]/175/[60, 55, 30] | St:15; StBo:25 + Linh:5; BaoKich:15 + Linh:5; Xuyen:15 + LoopAttack:1 |
| 66 | Thiết Thương Binh | TT | 6134 | [97, 625, 0] | 100 | [94, 94, 92] | 103 | 50 | 0 | 50 | 0 | 0 | 0 | 0/100 | 10/13 | [102, 107, 0]/156/[43, 48, 22] |  |
| 67 | Thuẫn Binh | TB | 6099 | [85, 0, 0] | 120 | [100, 90, 85] | 100 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 0/19 | [90, 0, 0]/155/[43, 45, 20] |  |
| 68 | Thuẫn Bài Binh | TB | 6135 | [75, 260, 0] | 100 | [89, 85, 83] | 95 | 0 | 0 | 0 | 0 | 0 | 0 | 0/100 | 0/19 | [112, 120, 0]/125/[41, 56, 17] |  |
| 69 | Thương Binh | TB | 6136 | [100, 500, 0] | 100 | [92, 82, 86] | 103 | 50 | 0 | 50 | 0 | 0 | 0 | 0/100 | 0/40 | [104, 118, 0]/157/[40, 61, 23] |  |
| 70 | Tiễn Lâu Xa | TL | 6046 | [112, 0, 0] | 100 | [83, 86, 91] | 91 | 200 | 0 | 0 | 0 | 100 | 0 | 0/0 | 0/0 | [120, 0, 0]/134/[40, 48, 19] |  |
| 71 | Trường Cung Binh | TC | 6138 | [96, 550, 0] | 100 | [85, 86, 97] | 96 | 75 | 50 | 0 | 0 | 0 | 0 | 0/100 | 0/11 | [95, 110, 0]/137/[47, 58, 26] |  |
| 72 | Trường Thương Trận | TT | 6139 | [96, 420, 0] | 100 | [94, 98, 88] | 104 | 50 | 0 | 75 | 0 | 0 | 0 | 0/50 | 0/40 | [106, 129, 0]/178/[47, 58, 25] | St:15; StKy:15 + BaoKich:10; Linh:20 + Xuyen:5; NoDau:100 + St_PhiaSau:75 |
| 73 | Trọng Cung Binh | TC | 6141 | [95, 555, 0] | 100 | [91, 91, 96] | 94 | 50 | 0 | 0 | 0 | 0 | 0 | 0/100 | 0/4 | [113, 118, 0]/137/[47, 58, 26] |  |
| 74 | Trọng Hình Cung Binh | TH | 6142 | [97, 525, 0] | 100 | [92, 88, 91] | 96 | 200 | 0 | 0 | 20 | 0 | 0 | 0/50 | 0/4 | [106, 124, 0]/137/[47, 58, 26] |  |
| 75 | Xung Phong Kỵ | XP | 6144 | [100, 425, 0] | 100 | [98, 100, 89] | 106 | 50 | 50 | 75 | 25 | 0 | 75 | 0/100 | 0/35 | [113, 120, 0]/141/[48, 49, 26] | St:15; ChongDo:25 + PhanKich:10; StBinh:-15 + BenBi:10; Linh:20 + Stun_Hp_Hp:50 |
| 76 | Ám Ảnh Kỵ | AA | 6145 | [103, 435, 0] | 100 | [89, 91, 92] | 93 | 180 | 100 | 50 | 0 | 0 | 0 | 0/50 | 0/11 | [113, 128, 0]/145/[42, 54, 19] | St:15; StCung:25 + ChinhXac:10; Xuyen:10 + HutMau:10; St:30 + NoDau:100 |
| 77 | Âm Dương Thuật Sĩ | AD | 6084 | [0, 0, 350] | 100 | [90, 98, 91] | 96 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 36/0 | [0, 0, 23]/142/[42, 44, 30] | St:15; MinhMan:15; Xuyen:15; St:30 + AmDuong_Shield_White:30 |
| 78 | Đao Binh | ĐB | 6146 | [97, 265, 0] | 100 | [93, 93, 88] | 99 | 225 | 0 | 100 | 25 | 0 | 0 | 0/100 | 0/37 | [105, 116, 0]/159/[38, 46, 22] | St:15; BaoKich:15 + ChinhXac:10; StBao:15 + Linh:10; St:30 + St_Main:1 |
| 79 | Đạp Tuyết Khinh Bộ | ĐT | 6149 | [92, 290, 0] | 100 | [88, 88, 88] | 93 | 0 | 150 | 50 | 0 | 0 | 0 | 0/100 | 0/37 | [91, 113, 0]/137/[35, 38, 26] | St:10 + HoiNo:25; St:10 + HoiNo:25; St:10 + HoiNo:25; St:30 + HoiNo:25 |
| 80 | Đầu Mâu Binh | ĐM | 6150 | [100, 550, 0] | 100 | [95, 95, 89] | 103 | 100 | 0 | 50 | 0 | 0 | 0 | 0/50 | 0/4 | [108, 135, 0]/150/[37, 50, 24] |  |
| 81 | Đầu Thạch Xa | ĐT | 6049 | [98, 0, 0] | 100 | [92, 91, 95] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 9/0 | [110, 0, 0]/157/[42, 49, 26] |  |
| 82 | Trọng Bộ Binh | TB | 6140 | [82, 435, 0] | 100 | [92, 89, 87] | 103 | 50 | 0 | 40 | 0 | 0 | 0 | 0/100 | 41/26 | [105, 103, 0]/156/[48, 44, 22] |  |
| 83 | Bạch Mã Nghĩa Tòng | BM | 6088 | [100, 590, 0] | 100 | [88, 98, 92] | 98 | 70 | 190 | 50 | 0 | 0 | 0 | 0/100 | 0/38 | [112, 121, 0]/146/[40, 56, 25] |  |
| 84 | Kim Kích Cẩm Vệ | KK | 6111 | [102, 500, 0] | 100 | [93, 82, 96] | 104 | 250 | 0 | 68 | 0 | 0 | 0 | 0/100 | 42/46 | [109, 118, 0]/157/[40, 61, 23] |  |
| 85 | Thanh Phong Tiễn Xa | TP | 6044 | [78, 0, 0] | 100 | [85, 90, 80] | 87 | 175 | 0 | 0 | 0 | 200 | 0 | 0/0 | 7/0 | [138, 0, 0]/110/[48, 62, 25] | St:15; StCung:15 + ChinhXac:15; LoopAttack:-1 + HutMau:15; St:30 + Xoa_Buff:1 |
| 86 | Hỏa Thạch Xa | HT | 6106 | [80, 0, 0] | 100 | [92, 91, 95] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 9/0 | [120, 0, 0]/157/[42, 49, 26] |  |
| 87 | Bộ Binh | BB | 6097 | [100, 400, 80] | 0 | [93, 93, 100] | 100 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 44/0 | [0, 0, 0]/1000/[0, 0, 0] |  |
| 88 | Hắc Hóa Thuật Sĩ | HH | 6054 | [0, 0, 330] | 100 | [89, 86, 99] | 91 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 45/0 | [0, 0, 26]/165/[44, 66, 29] |  |
| 89 | Đoạt Hồn Kỵ | ĐH | 6147 | [93, 365, 0] | 100 | [92, 92, 89] | 99 | 100 | 60 | 0 | 0 | 0 | 0 | 0/100 | 0/47 | [113, 120, 0]/149/[55, 47, 20] | St:15; Linh:10 + ChinhXac_Aoe:10; Xuyen:10 + BaoKich:10; St:30 + BuffSt_Aoe_Kill:50 |
| 90 | Thạch Thần Sách Sĩ | TT | 6073 | [0, 0, 180] | 100 | [91, 89, 93] | 89 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 51/0 | [0, 0, 38]/140/[39, 38, 32] | St:10; StCanChien:15 + BuffEnergyTT:100; MinhMan:15 + Linh:5; St:30 + St:-10 |
| 91 | Cuồng Phong Sách Sĩ | CP | 6066 | [0, 0, 360] | 100 | [83, 85, 92] | 90 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 53/0 | [0, 0, 36]/141/[48, 40, 22] | St:10; StHoTro:20 + HutMau:10; MinhMan:10 + Xuyen:10; St:20 + St_LinhMatB:60 |
| 92 | U Linh Sách Sĩ | UL | 6079 | [0, 0, 335] | 100 | [96, 91, 96] | 97 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 54/0 | [0, 0, 27]/146/[39, 51, 23] |  |
| 93 | Quỷ Kế Sách Sĩ | QK | 6070 | [0, 0, 340] | 100 | [95, 99, 95] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 55/0 | [0, 0, 27]/140/[41, 55, 31] | TucTri:10 + StBinh:-5; Linh:10 + Attack_GiamNo_Aoe:50; St:-15 + Miss_stun:1; St:30 + BuffNo:-30 |
| 94 | Hộ Pháp Đội | HP | 6058 | [0, 0, 0] | 100 | [86, 98, 90] | 98 | 0 | 0 | 0 | 150 | 0 | 150 | 0/0 | 52/0 | [0, 0, 0]/141/[47, 57, 24] | StBinh:-15 + Linh:5; KienDinh_Aoe:15 + Linh:5; TucTri_Aoe:15 + Linh:5; St_All:-25 + Defend:15 |
| 95 | Lục Lâm Dã Chiến | LL | 6123 | [103, 420, 0] | 100 | [95, 88, 100] | 102 | 0 | 0 | 80 | 0 | 0 | 0 | 0/100 | 0/15 | [112, 156, 0]/177/[55, 58, 27] | St:15; StBinh:-15 + Linh:5; KienDinh:30 + Xuyen:5; St:30 + Hoimau_Aoe_St:50 |
| 96 | Phá Trận Chiến Đội | PT | 6067 | [0, 0, 0] | 100 | [88, 105, 85] | 104 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 56/0 | [0, 0, 0]/180/[42, 75, 24] | St:-15 + Linh:5; KienDinh_Aoe:-15 + Linh:5; TucTri_Aoe:-15 + Linh:5; St_All:15 + Defend:-15 |
| 97 | Hổ Báo Kỵ | HB | 6108 | [98, 380, 0] | 100 | [99, 94, 94] | 93 | 150 | 0 | 0 | 0 | 0 | 0 | 0/100 | 0/48 | [128, 134, 0]/171/[48, 42, 26] | St:15; StBo:25 + ChongDo:10; NoDau:150; BaoKich:15 + St:35 |
| 98 | Vân Vũ Thánh Sư | VV | 6080 | [0, 0, 145] | 100 | [80, 80, 90] | 95 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 58/0 | [0, 0, 25]/153/[50, 60, 30] | St:-10; BuffPercentNo:-10; St:25; BuffPercentNo:-15 + BuffPercentNo:30 |
| 99 | Tinh Tế Thần Sư | TT | 6077 | [0, 0, 430] | 100 | [87, 96, 83] | 103 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 59/0 | [0, 0, 28]/134/[35, 52, 21] | St:15; KienDinh:10 + GiamStPhep:15; MinhMan:10 + ChinhXac:20; St:30 + HutMau:30 |
| 100 | Cuồng Nộ Chú Sư | CN | 6051 | [0, 0, 215] | 100 | [95, 96, 83] | 104 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 60/51 | [0, 0, 31]/134/[52, 69, 24] | GiamStVat:25; GiamStPhep:25; Xuyen:15; BaoKich:25 + MaxEnergy:100 |
| 101 | Nỏ Thần Gia Cát | NT | 6040 | [81, 0, 0] | 100 | [90, 88, 92] | 106 | 150 | 0 | 0 | 0 | 0 | 0 | 0/0 | 61/0 | [99, 0, 0]/125/[46, 74, 29] | BaoKich:15; StMuu:15 + ChinhXac:10; StBao:25; St:25 + HieuUngSt:-25 |
| 102 | Đạo Nho | ĐN | 6085 | [0, 0, 285] | 100 | [96, 91, 87] | 101 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 17/0 | [0, 0, 23]/173/[51, 69, 31] | Linh:5 + DaoNho:1000; Linh:5 + DaoNho:1500; Linh:5 + DaoNho:1500; St:30 + DaoNho:3000 |
| 103 | Thương Long Kỵ | TL | 6137 | [93, 200, 0] | 100 | [84, 90, 83] | 82 | 0 | 100 | 0 | 100 | 0 | 0 | 0/100 | 0/49 | [50, 50, 0]/166/[34, 57, 24] |  |
| 104 | Huyền Vũ | HV | 6095 | [2500, 5000, 1000] | 100 | [100, 100, 100] | 500000 | 200 | 100 | 50 | 100000 | 0 | 150 | 0/100 | 0/50 | [10000, 10000, 10000]/971094/[400, 1000, 200] |  |
| 105 | Thủy Nguyệt Tế Sư | TN | 6076 | [0, 0, 0] | 100 | [95, 96, 98] | 86 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 62/0 | [0, 0, 0]/137/[44, 47, 21] | StBinh:-15; TucTri_Aoe:15; BaoKich_Aoe:-25; ChinhXac_Aoe:-25 + ThuyMac:15 |
| 106 | Ám Ảnh Tế Sư | AA | 6083 | [0, 0, 0] | 100 | [90, 91, 93] | 96 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 63/0 | [0, 0, 0]/156/[44, 47, 21] | StBinh:-10; StBo:-15 + StCanChien:-15; KienDinh:30 + Linh:5; St:-15 + VuDieuThaoNguyen:300 |
| 107 | Phích Lịch Nỗ Pháo | PL | 6043 | [43, 0, 0] | 100 | [83, 96, 93] | 91 | 50 | 0 | 50 | 0 | 0 | 0 | 0/0 | 65/0 | [114, 0, 0]/154/[36, 43, 17] | StBinh:10; StKhinhBinh:15 + ChinhXac:15; Xuyen:15; St:30 + StLienTuc_Stun:3 |
| 108 | Liệt Hỏa Địch Nỗ | LH | 6118 | [100, 340, 0] | 100 | [89, 100, 89] | 93 | 150 | 0 | 0 | 0 | 0 | 0 | 0/100 | 64/52 | [144, 150, 0]/148/[60, 55, 30] | St:15; StTrongBinh:15 + Fire:15; BaoKich:15 + ChinhXac:10; St:30 + HutMau:15 |
| 109 | Cự Đao Thiết Xa | CĐ | 6036 | [165, 0, 0] | 100 | [105, 90, 95] | 104 | 100 | 0 | 0 | 0 | 0 | 0 | 0/0 | 66/0 | [138, 0, 0]/173/[66, 31, 34] | Linh:10; ChinhXac:15 + GiamStPhep:15; Xuyen:15; St:30 + Defend:-15 |
| 110 | Quy Giáp Binh | QG | 6131 | [70, 380, 0] | 100 | [96, 104, 88] | 95 | 0 | 0 | 50 | 0 | 0 | 100 | 0/100 | 0/53 | [123, 200, 0]/222/[40, 40, 40] | StBinh:-10; StCung:-25 + HoiNo:50; ChongDo_Aoe:15 + Linh:10; St:30 + HoiNo:50 |
| 111 | Oanh Thiên Pháo | OT | 6042 | [77, 0, 0] | 100 | [96, 96, 96] | 96 | 100 | 0 | 0 | 0 | 0 | 0 | 0/0 | 67/0 | [140, 0, 0]/161/[68, 73, 38] | StBinh:-10; BaoKich:10 + ChongDo:10; Xuyen:10 + ChinhXac:10; St:30 + StBinh:10 |
| 112 | Chấn Thiên Pháo | CT | 6033 | [45, 0, 0] | 100 | [86, 88, 87] | 93 | 0 | 0 | 0 | 0 | 100 | 0 | 0/0 | 68/0 | [135, 0, 100]/161/[50, 51, 28] | St:10; StThuan:15 + StCung:-15; ChinhXac:30; St:30 + StBinh:10 |
| 113 | Quân Y Đội | QY | 6069 | [0, 0, 50] | 100 | [97, 99, 91] | 91 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 29/0 | [0, 0, 40]/171/[57, 42, 31] | StBinh:-10; ChongDo:20 + Linh:5; HoiMau:20 + Linh:5; St_All:-15 + NoiTai_QuanY:30 |
| 114 | Hiệu Giác Đội | HG | 6052 | [0, 0, 0] | 100 | [96, 100, 92] | 94 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 70/0 | [0, 0, 0]/165/[76, 67, 44] | BuffNo:5 + BuffNo:-5; St:-10 + KienDinh:20; BuffNo:5 + BuffNo:-5; StBinh:-20 + Linh_ItemDmg:1 |
| 115 | Thánh thuật sĩ | TT | 6072 | [0, 0, 230] | 0 | [95, 91, 90] | 99 | 0 | 0 | 0 | 0 | 0 | 0 | 0/0 | 71/0 | [0, 0, 33]/159/[42, 74, 27] | St:15; KienDinh:30 + KienDinh_Aoe:15; Xuyen:10 + MinhMan:10; St:30 + BaoKich_Aoe:-20 |
| 116 | Huyết Tế Tự | HT | 6053 | [0, 0, 40] | 100 | [99, 96, 100] | 88 | 0 | 0 | 0 | 100 | 0 | 0 | 0/0 | 72/0 | [0, 0, 30]/143/[49, 57, 30] | StBinh:-10 + Linh:5; St_Hp_Lose:-60 + Linh:5; KienDinh_Aoe:20 + Linh:5; StBinh:20 + Buff_HpLose:100 |
| 117 | Hỗn Nguyên Tế Sư | HN | 6057 | [0, 425, 320] | 100 | [91, 94, 100] | 100 | 100 | 250 | 0 | 0 | 100 | 0 | 0/100 | 73/54 | [0, 55, 29]/148/[50, 61, 26] | St:15; NeTranh_Aoe:10 + BaoKich:10; Xuyen:10 + ChinhXac:10; St:30 + StBao:30 |

## Danh sách Binh chủng `sharedassets0.assets` (`117` ScriptableObjects)

| # | `m_Name` | Tên | `pid` | Damage | Defend | Health | Base (Dmg/HP/Def) | Nâng binh | Mô tả |
|---:|---|---|---:|---|---|---:|---|---|---|
| 0 | Bàn Thạch Giáp Xa - | Bàn Thạch Giáp Xa | 6032 | [30, 0, 0] | [105, 100, 105] | 96 | [96, 0, 0]/139/[32, 50, 10] | Linh:10; GiamStVat_Aoe:20; GiamStPhep_Aoe:20; ChongDo_Aoe:20 + GiamSt_Aoe_GiamDan:50 | Chống chịu cao |
| 1 | Chấn Thiên Pháo | Chấn Thiên Pháo | 6033 | [45, 0, 0] | [86, 88, 87] | 93 | [135, 0, 100]/161/[50, 51, 28] | St:10; StThuan:15 + StCung:-15; ChinhXac:30; St:30 + StBinh:10 | Sát thương lớn |
| 2 | Cư Thụ Tiễn Tháp Xa - | Cự Thụ Tiễn Tháp Xa | 6034 | [97, 0, 0] | [82, 87, 93] | 91 | [122, 0, 0]/158/[46, 54, 22] | St:15; BaoKich_Aoe:10 + ChinhXac:5; StBinh:15 + Xuyen:5; StBao:50 + BaoKich_StChuan:25 | chuyên gia bạo kích, sát thương lớn |
| 3 | Cự hình thiết chùyf xa | Cự Hình Thiết Chùy Xa | 6035 | [105, 0, 0] | [95, 97, 92] | 99 | [105, 0, 0]/141/[38, 50, 21] |  | sát thương lớn và bạo kích |
| 4 | Cự Đao Thiết Xa | Cự Đao Thiết Xa | 6036 | [165, 0, 0] | [105, 90, 95] | 104 | [138, 0, 0]/173/[66, 31, 34] | Linh:10; ChinhXac:15 + GiamStPhep:15; Xuyen:15; St:30 + Defend:-15 | Nâng cấp của Đầu Thạch Xa |
| 5 | Hỏa Ngưu Trận - | Hỏa Ngưu Trận | 6037 | [61, 0, 0] | [94, 92, 90] | 99 | [123, 0, 0]/163/[45, 57, 29] | StBinh:10; Fire:15 + StBo:15; Linh:25; St:15 + St_ChenhLechHp:100 | Chống đỡ và bạo kích và thiện chiến |
| 6 | Liệt Hỏa Nỗ Pháo - | Liệt Hỏa Nỗ Pháo | 6038 | [93, 0, 0] | [88, 89, 90] | 92 | [114, 0, 0]/132/[36, 43, 17] | St:15; StKhinhBinh:15 + GiamStPhep:15; BaoKich_Aoe:10 + ChinhXac:10; St:20 + Fire_TangSt:80 | Nâng cấp của Nỗ Pháo Xa |
| 7 | Nguyên nhung nỗ | Nguyên Nhung Nỗ | 6039 | [88, 0, 0] | [95, 100, 106] | 99 | [110, 0, 0]/135/[38, 66, 18] | St:15; GiamStPhep:15 + HutMau:10; KienDinh:15 + ChinhXac:15; St:-15 + St_Noitai:15 | Sát thương lớn |
| 8 | Nỏ thần gia cát ------------------- | Nỏ Thần Gia Cát | 6040 | [81, 0, 0] | [90, 88, 92] | 106 | [99, 0, 0]/125/[46, 74, 29] | BaoKich:15; StMuu:15 + ChinhXac:10; StBao:25; St:25 + HieuUngSt:-25 | Sát thương lớn, bạo kích và chống đỡ |
| 9 | Nỗ Pháo Xa - | Nỗ Pháo Xa | 6041 | [89, 0, 0] | [86, 99, 88] | 95 | [116, 0, 0]/151/[39, 55, 25] |  | Bình thường |
| 10 | Oanh Thiên Pháo | Oanh Thiên Pháo | 6042 | [77, 0, 0] | [96, 96, 96] | 96 | [140, 0, 0]/161/[68, 73, 38] | StBinh:-10; BaoKich:10 + ChongDo:10; Xuyen:10 + ChinhXac:10; St:30 + StBinh:10 | Bạo kích và chống đỡ |
| 11 | Phích Lịch Nỗ Pháo | Phích Lịch Nỗ Pháo | 6043 | [43, 0, 0] | [83, 96, 93] | 91 | [114, 0, 0]/154/[36, 43, 17] | StBinh:10; StKhinhBinh:15 + ChinhXac:15; Xuyen:15; St:30 + StLienTuc_Stun:3 | Sát thương lớn và chống đỡ và thiện chiến |
| 12 | Thanh Phong Tiễn Xa | Thanh Phong Tiễn Xa | 6044 | [78, 0, 0] | [85, 90, 80] | 87 | [138, 0, 0]/110/[48, 62, 25] | St:15; StCung:15 + ChinhXac:15; LoopAttack:-1 + HutMau:15; St:30 + Xoa_Buff:1 | Bạo kích và sát thương duy trì |
| 13 | Thiên Lôi Oanh - | Thiên Lôi Oanh | 6045 | [95, 0, 0] | [90, 89, 98] | 102 | [100, 0, 0]/166/[48, 54, 24] | St:15; GiamStVat:15 + ChongDo:15; ChinhXac:20 + Linh:10; KhongChe:60 + Stun_TangSt:60 | Nâng cấp của Đầu Thạch Xa |
| 14 | Tiễn Lâu Xa - | Tiễn Lâu Xa | 6046 | [112, 0, 0] | [83, 86, 91] | 91 | [120, 0, 0]/134/[40, 48, 19] |  | Bạo kích và sát thương lớn |
| 15 | Tử Điện Kính Nỗ - | Tử Điện Kính Nỗ | 6047 | [115, 380, 0] | [90, 90, 90] | 92 | [113, 126, 0]/143/[46, 48, 19] | HutMau:15 + ChinhXac:5; BaoKich_Aoe:15 + ChinhXac:5; Xuyen:15 + ChinhXac:5; St:30 + Kill_KhienTQ:1 | Bạo kích, né tránh và thiện chiến |
| 16 | U Linh nỗ pháo | U Linh Nỗ Pháo | 6048 | [96, 0, 0] | [98, 95, 94] | 95 | [120, 0, 0]/143/[41, 38, 21] | St:15; Xuyen:10 + Toxic:15; ChinhXac:15 + HutMau:30; St:30 + Toxic_St:-50 | Nâng cấp của Nỗ Pháo Xa |
| 17 | Đầu Thạch Xa - | Đầu Thạch Xa | 6049 | [98, 0, 0] | [92, 91, 95] | 99 | [110, 0, 0]/157/[42, 49, 26] |  | Phán đoán và chống đỡ |
| 18 | Chiến Cổ Đội - | Chiến Cổ Đội | 6050 | [0, 0, 0] | [87, 94, 92] | 98 | [0, 0, 0]/141/[40, 50, 20] | BuffNo:5 + BuffNo:-5; Linh:5 + StMuu:-10; BuffNo:5 + BuffNo:-5; BuffNo:6 + ChongDo_LinhMat:1 | Bình thường |
| 19 | Cuồng nộ chú sư ------------- | Cuồng Nộ Chú Sư | 6051 | [0, 0, 215] | [95, 96, 83] | 104 | [0, 0, 31]/134/[52, 69, 24] | GiamStVat:25; GiamStPhep:25; Xuyen:15; BaoKich:25 + MaxEnergy:100 | Tỉ lệ thành công cao |
| 20 | Hiệu giác đội | Hiệu Giác Đội | 6052 | [0, 0, 0] | [96, 100, 92] | 94 | [0, 0, 0]/165/[76, 67, 44] | BuffNo:5 + BuffNo:-5; St:-10 + KienDinh:20; BuffNo:5 + BuffNo:-5; StBinh:-20 + Linh_ItemDmg:1 | Phòng thủ lớn |
| 21 | Huyết Tế Tự | Huyết Tế Tự | 6053 | [0, 0, 40] | [99, 96, 100] | 88 | [0, 0, 30]/143/[49, 57, 30] | StBinh:-10 + Linh:5; St_Hp_Lose:-60 + Linh:5; KienDinh_Aoe:20 + Linh:5; StBinh:20 + Buff_HpLose:100 | Tỉ lệ thành công cao, trị liệu trung bình, kiên định |
| 22 | Hắc hóa thuật sĩ | Hắc Hóa Thuật Sĩ | 6054 | [0, 0, 330] | [89, 86, 99] | 91 | [0, 0, 26]/165/[44, 66, 29] |  | Tỉ lệ thành công khá cao |
| 23 | Hỏa kế sách sĩ | Hỏa Kế Sách Sĩ | 6055 | [0, 0, 335] | [92, 92, 89] | 95 | [0, 0, 20]/148/[42, 46, 29] |  | Tỉ lệ thành công khá cao |
| 24 | Hồng Thủy Sách Sĩ - | Hồng Thủy Sách Sĩ | 6056 | [0, 0, 270] | [91, 87, 85] | 91 | [0, 0, 24]/147/[46, 58, 31] | St:15; St:-10 + StKy:-15; MinhMan:15 + Linh:5; Xuyen:10 + BuffSt_Vertical:35 | Tỉ lệ thành công khá cao |
| 25 | Hỗn Nguyên Tế Sư | Hỗn Nguyên Tế Sư | 6057 | [0, 425, 320] | [91, 94, 100] | 100 | [0, 55, 29]/148/[50, 61, 26] | St:15; NeTranh_Aoe:10 + BaoKich:10; Xuyen:10 + ChinhXac:10; St:30 + StBao:30 | Tỉ lệ thành công cao, cơ động |
| 26 | Hộ Pháp Đội | Hộ Pháp Đội | 6058 | [0, 0, 0] | [86, 98, 90] | 98 | [0, 0, 0]/141/[47, 57, 24] | StBinh:-15 + Linh:5; KienDinh_Aoe:15 + Linh:5; TucTri_Aoe:15 + Linh:5; St_All:-25 + Defend:15 | Kiên định và bền bỉ, tỉ lệ thành công khá cao |
| 27 | Kinh Cức Thuật Sĩ - | Kinh Cức Thuật Sĩ | 6059 | [0, 0, 0] | [85, 83, 87] | 98 | [0, 0, 0]/156/[42, 58, 32] | MinhMan:10; GiamStVat:15 + Linh:5; Toxic_Hoimau:25; St:-10 + Toxic_St:-50 | Tỉ lệ thành công trung bình |
| 28 | Liệt Hỏa Sách Sĩ - | Liệt Hỏa Sách Sĩ | 6060 | [0, 0, 240] | [92, 99, 96] | 99 | [0, 0, 18]/153/[42, 42, 35] | MinhMan:10; StCung:-15 + Linh:5; St:-15; St:20 + AutoFire:60 | Tỉ lệ thành công khá cao |
| 29 | Liệt Nhật Thuật Sĩ - | Liệt Nhật Thuật Sĩ | 6061 | [0, 0, 0] | [88, 86, 89] | 89 | [0, 0, 0]/143/[41, 40, 23] | KhongChe:10; St:-10; MinhMan:10; KhongChe:20 + Stun_HoiHpMax:10 | Bình thường |
| 30 | Lôi Kích Thuật Sĩ - | Lôi Kích Thuật Sĩ | 6062 | [0, 0, 500] | [82, 84, 93] | 93 | [0, 0, 25]/147/[43, 50, 30] |  | Sắc xuất trúng thấp, sát thương cao |
| 31 | Lôi Thần Sách Sĩ - | Lôi Thần Sách Sĩ | 6063 | [0, 0, 210] | [90, 97, 93] | 100 | [0, 0, 24]/163/[53, 61, 40] | KhongChe:15 + Linh:5; TucTri:15 + Linh:5; MinhMan:15 + Linh:5; St:30 + NhanSt_Stun:15 | Túc trí cao, tỉ lệ thành công khá cao |
| 32 | Lương Thảo Đội - | Lương Thảo Đội | 6064 | [0, 0, 68] | [93, 88, 91] | 99 | [0, 0, 30]/140/[58, 66, 24] | StBinh:-15; ChongDo_Aoe:20; St:-15; HoiMau:30 + Shield_White_Aoe:1 | Tỉ lệ thành công rất cao, trị liệu khá cao |
| 33 | Lạc Thạch Sách Sĩ - | Lạc Thạch Sách Sĩ | 6065 | [0, 0, 185] | [87, 90, 89] | 91 | [0, 0, 35]/130/[46, 57, 30] | StBinh:10; StCanChien:15 + StCanChien:-15; MinhMan:15 + ChinhXac:10; St:30 + Xuyen:10 | Tỉ lệ thành công trung bình |
| 34 | Phong Sát Sách Sĩ | Cuồng Phong Sách Sĩ | 6066 | [0, 0, 360] | [83, 85, 92] | 90 | [0, 0, 36]/141/[48, 40, 22] | St:10; StHoTro:20 + HutMau:10; MinhMan:10 + Xuyen:10; St:20 + St_LinhMatB:60 | Tỉ lệ thành công khá cao |
| 35 | Phá trận chiến đội | Phá Trận Chiến Đội | 6067 | [0, 0, 0] | [88, 105, 85] | 104 | [0, 0, 0]/180/[42, 75, 24] | St:-15 + Linh:5; KienDinh_Aoe:-15 + Linh:5; TucTri_Aoe:-15 + Linh:5; St_All:15 + Defend:-15 | Hp cao, tỉ lệ thành công khá cao |
| 36 | Quân Lạc Đội - | Quân Lạc Đội | 6068 | [0, 0, 0] | [92, 94, 90] | 101 | [0, 0, 0]/142/[51, 49, 25] | BuffNo:5; Linh:5 + StXe:-15; BuffNo:5; St:-20 + St_E_Die:-10 | Túc trí và kiên định |
| 37 | Quân Y Đội | Quân Y Đội | 6069 | [0, 0, 50] | [97, 99, 91] | 91 | [0, 0, 40]/171/[57, 42, 31] | StBinh:-10; ChongDo:20 + Linh:5; HoiMau:20 + Linh:5; St_All:-15 + NoiTai_QuanY:30 | Tỉ lệ thành công rất cao, trị liệu trung bình, khi đứng trên sân, sát thương đồng minh phải nhận không thể vượt quá 60% lính tối đa |
| 38 | Quỷ kế sách sĩ | Quỷ Kế Sách Sĩ | 6070 | [0, 0, 340] | [95, 99, 95] | 99 | [0, 0, 27]/140/[41, 55, 31] | TucTri:10 + StBinh:-5; Linh:10 + Attack_GiamNo_Aoe:50; St:-15 + Miss_stun:1; St:30 + BuffNo:-30 | Sắc xuất trúng cao |
| 39 | Thanh Phong Sách Sĩ - | Thanh Phong Sách Sĩ | 6071 | [0, 0, 290] | [90, 91, 90] | 97 | [0, 0, 21]/150/[42, 50, 26] |  | Tỉ lệ thành công rất cao, túc trí |
| 40 | Thánh thuật sĩ | Thánh thuật sĩ | 6072 | [0, 0, 230] | [95, 91, 90] | 99 | [0, 0, 33]/159/[42, 74, 27] | St:15; KienDinh:30 + KienDinh_Aoe:15; Xuyen:10 + MinhMan:10; St:30 + BaoKich_Aoe:-20 | Tỉ lệ thành công cao |
| 41 | Thạch Thần sách sĩ | Thạch Thần Sách Sĩ | 6073 | [0, 0, 180] | [91, 89, 93] | 89 | [0, 0, 38]/140/[39, 38, 32] | St:10; StCanChien:15 + BuffEnergyTT:100; MinhMan:15 + Linh:5; St:30 + St:-10 | Tỉ lệ thành công trung bình |
| 42 | Thủy Thần Sách Sĩ - | Thủy Thần Sách Sĩ | 6074 | [0, 0, 200] | [96, 96, 96] | 94 | [0, 0, 30]/168/[63, 69, 45] | StBinh:10; StKy:15 + Xuyen:5; Linh:10 + MinhMan:5; St:10 + BonusD_BonusK:15 | tỉ lệ thành công cao, giảm 15% sát thương từ kỵ binh |
| 43 | Thủy kế sách sĩ | Thủy Kế Sách Sĩ | 6075 | [0, 0, 350] | [95, 96, 86] | 98 | [0, 0, 19]/136/[42, 46, 29] |  | Tỉ lệ thành công trung bình, sát thương trung bình |
| 44 | Thủy nguyệt tế sư | Thủy Nguyệt Tế Sư | 6076 | [0, 0, 0] | [95, 96, 98] | 86 | [0, 0, 0]/137/[44, 47, 21] | StBinh:-15; TucTri_Aoe:15; BaoKich_Aoe:-25; ChinhXac_Aoe:-25 + ThuyMac:15 | Tỉ lệ thành công trung bình |
| 45 | Tinh tế thần sư ------------- | Tinh Tế Thần Sư | 6077 | [0, 0, 430] | [87, 96, 83] | 103 | [0, 0, 28]/134/[35, 52, 21] | St:15; KienDinh:10 + GiamStPhep:15; MinhMan:10 + ChinhXac:20; St:30 + HutMau:30 | Tỉ lệ thành công cao |
| 46 | Tử Điện Thuật Sĩ - | Tử Điện Thuật Sĩ | 6078 | [0, 0, 260] | [84, 86, 90] | 97 | [0, 0, 19]/174/[41, 50, 20] | St:15; GiamStPhep_Aoe:15 + HutMau:15; Linh:15 + KienDinh:15; KhongChe_HpLoss:60 + Stun_Die:3 | Phiên bản khác của Lôi Kích Thuật Sĩ - dùng máu của bản thân để tăng tỉ lệ thành công |
| 47 | U Linh sách sĩ | U Linh Sách Sĩ | 6079 | [0, 0, 335] | [96, 91, 96] | 97 | [0, 0, 27]/146/[39, 51, 23] |  | Tỉ lệ thành công trung bình cao |
| 48 | Vân vũ thánh sư | Vân Vũ Thánh Sư | 6080 | [0, 0, 145] | [80, 80, 90] | 95 | [0, 0, 25]/153/[50, 60, 30] | St:-10; BuffPercentNo:-10; St:25; BuffPercentNo:-15 + BuffPercentNo:30 | Tỉ lệ thành công khá cao |
| 49 | Vũ Cơ - | Vũ Cơ | 6081 | [0, 0, 0] | [80, 91, 83] | 83 | [0, 0, 0]/139/[44, 47, 21] | MinhMan:15; St_All_GioiTinh:-30; TangNo:15 + Linh:5; NumTarget:1 + St_All_Nu:20 | Bình thường |
| 50 | Y Liệu Đội - | Y Liệu Đội | 6082 | [0, 0, 81] | [89, 90, 88] | 93 | [0, 0, 25]/163/[44, 50, 34] | MinhMan:10 + Linh:5; KienDinh:15 + BenBi:15; HoiMau:20 + St:-10; StBinh:20 + HoiSinh:50 | Tỉ lệ thành công khá cao, trị liệu cao |
| 51 | Ám ảnh tế sư | Ám Ảnh Tế Sư | 6083 | [0, 0, 0] | [90, 91, 93] | 96 | [0, 0, 0]/156/[44, 47, 21] | StBinh:-10; StBo:-15 + StCanChien:-15; KienDinh:30 + Linh:5; St:-15 + VuDieuThaoNguyen:300 | Tỉ lệ thành công trung bình |
| 52 | Âm Dương Thuật Sĩ | Âm Dương Thuật Sĩ | 6084 | [0, 0, 350] | [90, 98, 91] | 96 | [0, 0, 23]/142/[42, 44, 30] | St:15; MinhMan:15; Xuyen:15; St:30 + AmDuong_Shield_White:30 | Tỉ lệ thành công khá cao |
| 53 | Đạo Nho | Đạo Nho | 6085 | [0, 0, 285] | [96, 91, 87] | 101 | [0, 0, 23]/173/[51, 69, 31] | Linh:5 + DaoNho:1000; Linh:5 + DaoNho:1500; Linh:5 + DaoNho:1500; St:30 + DaoNho:3000 | Tỉ lệ thành công khá cao. Nhận sát thương sẽ phản lại tối đa 3000 máu |
| 54 | Bàn Thạch Trọng Bộ - | Bàn Thạch Trọng Bộ | 6086 | [77, 150, 0] | [93, 87, 83] | 101 | [123, 124, 0]/163/[60, 64, 40] |  | Chống chịu, chống đỡ và kiên định |
| 55 | Bạch Long Kỵ - | Bạch Long Kỵ | 6087 | [90, 300, 0] | [84, 88, 87] | 91 | [114, 125, 0]/142/[37, 51, 18] |  | Cơ động và bạo kích |
| 56 | Bạch Mã nghĩa tòng | Bạch Mã Nghĩa Tòng | 6088 | [100, 590, 0] | [88, 98, 92] | 98 | [112, 121, 0]/146/[40, 56, 25] |  | Cơ động, thiện chiến và bạo kích |
| 57 | Bạt Thụ Đầu Trịch - | Bạt Thụ Đầu Trịch | 6089 | [101, 480, 0] | [86, 92, 84] | 99 | [130, 127, 0]/163/[44, 46, 22] |  | Bạo kích lớn, thiện chiến |
| 58 | Chiến Cung Kỵ - | Chiến Cung Kỵ | 6090 | [96, 500, 0] | [87, 82, 99] | 92 | [102, 113, 0]/162/[43, 60, 18] |  | Bạo kích và cơ động |
| 59 | Chiến Tượng - | Chiến Tượng | 6091 | [88, 275, 0] | [93, 83, 82] | 101 | [100, 110, 0]/161/[56, 66, 22] |  | Thiện chiến cao, chống đỡ |
| 60 | Bộ Binh | Bộ Binh | 6092 | [100, 0, 0] | [85, 85, 90] | 102 | [99, 0, 0]/150/[52, 44, 22] |  |  |
| 61 | Cung Binh | Cung Binh | 6093 | [95, 0, 0] | [90, 90, 100] | 95 | [101, 0, 0]/140/[47, 58, 26] |  |  |
| 62 | Huyền Vũ | Huyền Vũ | 6095 | [2500, 5000, 1000] | [100, 100, 100] | 500000 | [10000, 10000, 10000]/971094/[400, 1000, 200] |  |  |
| 63 | Kỵ Binh | Kỵ Binh | 6096 | [90, 0, 0] | [88, 88, 88] | 97 | [96, 0, 0]/145/[48, 54, 23] |  |  |
| 64 | Test Binh chung | Bộ Binh | 6097 | [100, 400, 80] | [93, 93, 100] | 100 | [0, 0, 0]/1000/[0, 0, 0] |  |  |
| 65 | Thuẫn Binh | Thuẫn Binh | 6099 | [85, 0, 0] | [100, 90, 85] | 100 | [90, 0, 0]/155/[43, 45, 20] |  |  |
| 66 | Cự Thuẫn Binh - 60 | Cự Thuẫn Binh | 6100 | [70, 210, 0] | [91, 89, 87] | 99 | [98, 103, 0]/158/[34, 51, 19] |  | Chống đỡ và lì đòn, bị tấn công sẽ không thể hồi sĩ khí |
| 67 | Du Kích Kỵ - 60 | Du Kích Kỵ | 6101 | [96, 400, 0] | [86, 90, 91] | 94 | [115, 120, 0]/144/[40, 45, 24] |  | Bạo kích lớn |
| 68 | Hoàng Kim Kỵ - 60 | Hoàng Kim Kỵ | 6102 | [90, 335, 0] | [88, 88, 88] | 99 | [117, 115, 0]/158/[46, 45, 30] |  | Chống đỡ, kiên định và túc trí |
| 69 | Hoàng Kim Liên Nỏ - | Hoàng Kim Liên Nỏ | 6103 | [98, 400, 0] | [94, 91, 91] | 94 | [122, 124, 0]/144/[47, 57, 17] |  | Chủ lực xuyên phá, cân bằng lớn |
| 70 | Hoàng Kim Trọng Bộ - | Hoàng Kim Trọng Bộ | 6104 | [85, 0, 0] | [95, 90, 97] | 102 | [129, 0, 0]/161/[46, 49, 40] | KienDinh_Aoe:10; StCung:-15 + StCanChien:-15; TangNo:10 + Linh:10; GiamStMuu_Aoe:10 + St_Move_A:10 | Cân bằng, một phần công mưu sẽ chuyển hóa thành phòng thủ |
| 71 | Hắc Thạch Trọng Kỵ - | Hắc Thạch Trọng Kỵ | 6105 | [95, 120, 0] | [90, 91, 92] | 103 | [116, 118, 0]/161/[48, 50, 22] | StBinh:-15; St:-30 + St_Neft:-60; HoiMau:30 + Linh:5; St_All:-15 + CuongCong_LuuBi:30 | Cân bằng, bị tấn công sẽ hồi máu cho tất cả đồng minh dựa trên công thường, bản thân nhận 50% |
| 72 | Hỏa Thạch Xa | Hỏa Thạch Xa | 6106 | [80, 0, 0] | [92, 91, 95] | 99 | [120, 0, 0]/157/[42, 49, 26] |  | Phán đoán và chống đỡ |
| 73 | Hống Trư Kỵ | Hống Trư Kỵ | 6107 | [101, 605, 0] | [93, 90, 90] | 97 | [128, 131, 0]/168/[51, 58, 25] | St:15; StXe:-15 + GiamStVat:15; ChinhXac:15 + BaoKich:10; Linh:30 + St_Chuan_HpMax:30 | Sát thương lớn, bạo kích và thiện chiến |
| 74 | Hổ báo kỵ | Hổ Báo Kỵ | 6108 | [98, 380, 0] | [99, 94, 94] | 93 | [128, 134, 0]/171/[48, 42, 26] | St:15; StBo:25 + ChongDo:10; NoDau:150; BaoKich:15 + St:35 | Bạo kích và chống đỡ, sát thương lớn |
| 75 | Khinh Bộ Binh - | Khinh Bộ Binh | 6109 | [91, 385, 0] | [86, 90, 89] | 94 | [107, 114, 0]/173/[43, 58, 24] |  | Thiện chiến và cơ động |
| 76 | Khảm đao kỵ | Khảm Đao Kỵ | 6110 | [101, 600, 0] | [90, 87, 84] | 96 | [102, 158, 0]/159/[56, 46, 22] | St:15; St:-10 + HutMau:10; StBao:15 + ChinhXac:10; Xuyen:10 + KyNangLienTuc_CurrentHp:50 | Sát thương cực lớn, bạo kích và cơ động |
| 77 | Kim Kích Cẩm Vệ | Kim Kích Cẩm Vệ | 6111 | [102, 500, 0] | [93, 82, 96] | 104 | [109, 118, 0]/157/[40, 61, 23] |  | Bạo kích và thiện chiến, bạo kích sẽ hồi 50 điểm nộ |
| 78 | Kịch Độc Phiêu Binh - 60 | Kích Độc Phiêu Binh | 6112 | [93, 550, 0] | [89, 91, 98] | 101 | [105, 146, 0]/151/[44, 56, 31] |  | Sát thủ, thiện chiến, tăng 50% sát thương lên kẻ địch bị dính độc |
| 79 | Kích Bộ Binh | Kích Bộ Binh | 6113 | [91, 485, 0] | [93, 82, 86] | 101 | [106, 107, 0]/153/[40, 61, 23] |  | Chí mang và thiện chiến |
| 80 | Kính nỗ binh | Kính Nỗ Binh | 6114 | [92, 460, 0] | [89, 82, 93] | 96 | [95, 126, 0]/141/[47, 53, 26] |  | Cân bằng |
| 81 | Liệt Hỏa Khinh Bộ - 60 | Liệt Hỏa Khinh Bộ | 6115 | [97, 575, 0] | [90, 92, 90] | 104 | [98, 130, 0]/162/[46, 42, 22] |  | Cơ động và thiện chiến |
| 82 | Liệt Hỏa Kỵ - | Liệt Hỏa Kỵ | 6116 | [95, 350, 0] | [89, 91, 89] | 91 | [118, 118, 0]/148/[44, 47, 23] |  | Sát thương lớn và cơ động |
| 83 | Liệt Hỏa Trịch Mâu - | Liệt Hỏa Trịch Mâu | 6117 | [97, 410, 0] | [96, 92, 93] | 103 | [107, 124, 0]/156/[45, 50, 26] |  | Bạo kích cực đại, lì đòn |
| 84 | Liệt Hỏa Địch Nỗ | Liệt Hỏa Địch Nỗ | 6118 | [100, 340, 0] | [89, 100, 89] | 93 | [144, 150, 0]/148/[60, 55, 30] | St:15; StTrongBinh:15 + Fire:15; BaoKich:15 + ChinhXac:10; St:30 + HutMau:15 | Sát thương liên tục và bạo kích, đòn đánh và kỹ năng có tỉ lệ thiêu đốt mục tiêu trong 2 lượt |
| 85 | Lôi Điện Kỵ - | Lôi Điện Kỵ | 6119 | [92, 205, 0] | [85, 87, 90] | 90 | [118, 118, 0]/146/[43, 47, 30] | St:10 + HoiNo:25; St:10 + HoiNo:25; St:10 + HoiNo:25; KhongChe:50 + HoiNo:25 | Cơ động và sát thương lớn |
| 86 | Lăng Ba Kỵ - | Lăng Ba Kỵ | 6120 | [92, 420, 0] | [85, 86, 84] | 92 | [98, 105, 0]/148/[41, 41, 24] |  | Sở trường né tránh |
| 87 | Lăng Ba Ảnh Tử Phiêu - 60 | Lăng Ba Ảnh Tử Phiêu | 6121 | [102, 385, 0] | [92, 87, 87] | 102 | [124, 127, 0]/154/[41, 54, 34] |  | Bạo kích, cơ động và thiện chiến |
| 88 | Lưu Vân Cung Thủ - 60 | Lưu Vân Cung Thủ | 6122 | [102, 460, 0] | [88, 92, 101] | 88 | [103, 117, 0]/142/[49, 60, 18] |  | Bạo kích và thiện chiến |
| 89 | Lục Lâm Dã Chiến | Lục Lâm Dã Chiến | 6123 | [103, 420, 0] | [95, 88, 100] | 102 | [112, 156, 0]/177/[55, 58, 27] | St:15; StBinh:-15 + Linh:5; KienDinh:30 + Xuyen:5; St:30 + Hoimau_Aoe_St:50 | Thiện chiến, sát thương lớn |
| 90 | Cự Thuẫn Trọng Bộ - bỏ | Cự Thuẫn Trọng Bộ | 6124 | [95, 115, 0] | [100, 100, 100] | 130 | []/0/[] |  |  |
| 91 | Hộ Giáp Chiến Xa | Bàn Thạch Giáp Xa | 6125 | [70, 0, 0] | [130, 90, 80] | 105 | []/0/[] |  |  |
| 92 | Phong Thần Sách Sĩ - Khương Duy | Phong Thần Sách Sĩ | 6126 | [0, 0, 250] | [100, 100, 100] | 113 | []/0/[] |  |  |
| 93 | Vu Cổ ========== | Vũ Cơ | 6127 | [0, 0, 0] | [100, 100, 100] | 0 | []/0/[] |  |  |
| 94 | Y Sư ======= | Vũ Cơ | 6128 | [0, 0, 0] | [100, 100, 100] | 0 | []/0/[] |  |  |
| 95 | Phich lich chien ky | Phích lịch chiến kỵ | 6129 | [84, 265, 0] | [86, 88, 84] | 110 | [151, 159, 0]/168/[40, 66, 22] | St:10; NeTranh:10 + Linh:5; BaoKich:10 + ChinhXac:10; St:30 + Toxic:30 | Cơ động và chống đỡ |
| 96 | Phiêu Tuyết Trường Cung - | Phiêu Tuyết Trường Cung | 6130 | [96, 275, 0] | [89, 96, 85] | 95 | [98, 126, 0]/150/[45, 46, 20] | StBinh:15; StKhinhBinh:25 + StBo:25; NoDau:150; St:30 + Xoa_Buff:1 | Bạo kích và thiện chiến, sát thương lớn |
| 97 | Quy Giáp Binh | Quy Giáp Binh | 6131 | [70, 380, 0] | [96, 104, 88] | 95 | [123, 200, 0]/222/[40, 40, 40] | StBinh:-10; StCung:-25 + HoiNo:50; ChongDo_Aoe:15 + Linh:10; St:30 + HoiNo:50 | Nâng cấp của Thuẫn Bài Binh |
| 98 | Sư Tử Kỵ - | Sư Tử Kỵ | 6132 | [90, 440, 0] | [90, 89, 86] | 100 | [144, 150, 0]/175/[60, 55, 30] | St:15; StBo:25 + Linh:5; BaoKich:15 + Linh:5; Xuyen:15 + LoopAttack:1 | Sát thương lớn, toàn diện |
| 99 | Thiết Chùy Trọng Bộ - đơn | Thiết Chùy Trọng Bộ | 6133 | [89, 595, 0] | [92, 90, 88] | 108 | [106, 133, 0]/140/[49, 56, 21] | St:10; StTrongBinh:25 + StBao:10; Xuyen:10 + Linh:10; St_Noitai:100 + St_Hp_Lose:-65 | Sát thương lớn, máu càng ít sát thương càng tăng |
| 100 | Thiết Thương Binh - đơn | Thiết Thương Binh | 6134 | [97, 625, 0] | [94, 94, 92] | 103 | [102, 107, 0]/156/[43, 48, 22] |  | Cân bằng, hồi 25% máu tối đa khi tiêu diệt mục tiêu |
| 101 | Thuẫn bài binh - đơn | Thuẫn Bài Binh | 6135 | [75, 260, 0] | [89, 85, 83] | 95 | [112, 120, 0]/125/[41, 56, 17] |  | Chống đỡ và lì đòn |
| 102 | Thương Binh | Thương Binh | 6136 | [100, 500, 0] | [92, 82, 86] | 103 | [104, 118, 0]/157/[40, 61, 23] |  |  |
| 103 | Thương Long Kỵ | Thương Long Kỵ | 6137 | [93, 200, 0] | [84, 90, 83] | 82 | [50, 50, 0]/166/[34, 57, 24] |  | Cơ động và kiên định |
| 104 | Trường Cung Binh | Trường Cung Binh | 6138 | [96, 550, 0] | [85, 86, 97] | 96 | [95, 110, 0]/137/[47, 58, 26] |  |  |
| 105 | Trường Thương Trận - 60 | Trường Thương Trận | 6139 | [96, 420, 0] | [94, 98, 88] | 104 | [106, 129, 0]/178/[47, 58, 25] | St:15; StKy:15 + BaoKich:10; Linh:20 + Xuyen:5; NoDau:100 + St_PhiaSau:75 | Cân bằng lớn, tăng sát thương lên kỵ binh |
| 106 | Trọng bộ binh | Trọng Bộ Binh | 6140 | [82, 435, 0] | [92, 89, 87] | 103 | [105, 103, 0]/156/[48, 44, 22] |  | Tấn công làm giảm 15% phòng thủ của mục tiêu |
| 107 | Trọng cung binh | Trọng Cung Binh | 6141 | [95, 555, 0] | [91, 91, 96] | 94 | [113, 118, 0]/137/[47, 58, 26] |  |  |
| 108 | Trọng hình cung binh - 60 | Trọng Hình Cung Binh | 6142 | [97, 525, 0] | [92, 88, 91] | 96 | [106, 124, 0]/137/[47, 58, 26] |  | Sát thương lớn, bạo kích và chống chịu |
| 109 | Tử Thần Trọng Bộ ====== | Tử Thần Trọng Bộ | 6143 | [93, 400, 0] | [100, 100, 100] | 105 | [50, 100, 25]/178/[61, 81, 31] | TuThan:1; St_Aoe_HpCurrent:-30; St_Aoe_HpLose:30; St_Noitai:-5 + TuThan_Aoe:1 | Hành động sẽ mất 15% máu hiện tại. Khi còn sống, đồng minh sẽ nhận được một phần công tương ứng |
| 110 | Xung Phong Kỵ - | Xung Phong Kỵ | 6144 | [100, 425, 0] | [98, 100, 89] | 106 | [113, 120, 0]/141/[48, 49, 26] | St:15; ChongDo:25 + PhanKich:10; StBinh:-15 + BenBi:10; Linh:20 + Stun_Hp_Hp:50 | Cân bằng |
| 111 | Ám Ảnh Kỵ - 65 | Ám Ảnh Kỵ | 6145 | [103, 435, 0] | [89, 91, 92] | 93 | [113, 128, 0]/145/[42, 54, 19] | St:15; StCung:25 + ChinhXac:10; Xuyen:10 + HutMau:10; St:30 + NoDau:100 | Bạo kích và thiện chiến |
| 112 | Đao Binh - | Đao Binh | 6146 | [97, 265, 0] | [93, 93, 88] | 99 | [105, 116, 0]/159/[38, 46, 22] | St:15; BaoKich:15 + ChinhXac:10; StBao:15 + Linh:10; St:30 + St_Main:1 | Thiên chiến, sát thương lớn và bạo kích |
| 113 | Đoạt hồn kỵ | Đoạt Hồn Kỵ | 6147 | [93, 365, 0] | [92, 92, 89] | 99 | [113, 120, 0]/149/[55, 47, 20] | St:15; Linh:10 + ChinhXac_Aoe:10; Xuyen:10 + BaoKich:10; St:30 + BuffSt_Aoe_Kill:50 | Hp cao |
| 114 | Đăng Giáp Binh - | Đằng Giáp Binh | 6148 | [82, 235, 0] | [97, 98, 97] | 102 | [117, 126, 0]/152/[48, 63, 31] | StBinh:-10; StMuu:15 + ChongDo_Aoe:10; Linh:10 + HieuUng_TangNo:50; StBinh:25 + Defend:-15 | Chống chịu và chống đỡ cao |
| 115 | Đạp Tuyết Khinh Bộ - | Đạp Tuyết Khinh Bộ | 6149 | [92, 290, 0] | [88, 88, 88] | 93 | [91, 113, 0]/137/[35, 38, 26] | St:10 + HoiNo:25; St:10 + HoiNo:25; St:10 + HoiNo:25; St:30 + HoiNo:25 | Sát thương lớn và cơ động |
| 116 | Đầu Mâu Binh - 60 | Đầu Mâu Binh | 6150 | [100, 550, 0] | [95, 95, 89] | 103 | [108, 135, 0]/150/[37, 50, 24] |  | Cân bằng và lì đòn |

## Danh sách Đòn đánh (`DataGame.donDanhs`) (`74` mục)

| # | `pid` | `m_Name` | Tên | `attackType` | `buffType` | `damageType` | `attackKind` | `numTarget` | Hiệu ứng (`effects`) | Mô tả |
|---:|---:|---|---|---:|---:|---:|---:|---:|---|---|
| 0 | 7795 | 0 Dũng - đơn |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phổ thông |
| 1 | 7797 | Cự Thụ Tiễn Tháp Xa |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phổ thông |
| 2 | 7799 | D + all + fire |  | 4 | 0 | 0 | 0 | 0 | fire(turn=2,val=0.0,pct=0.33) | Tấn công tất cả mục tiêu, có tỉ lệ thiêu đốt trong 2 lượt |
| 3 | 7800 | D + dọc + fire crit |  | 2 | 0 | 0 | 0 | 0 | fire(turn=2,val=1.0,pct=0.0) | Tấn công hàng dọc kẻ địch, sát thương phổ thông, bạo kích thiêu đốt kẻ địch 2 lượt |
| 4 | 7801 | D + dọc + toxic |  | 2 | 0 | 0 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.5) |  |
| 5 | 7798 | D + H + Stun |  | 3 | 0 | 0 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.16) | Tấn công hàng ngang kẻ địch, có tỉ lệ choáng |
| 6 | 7802 | D + minH |  | 15 | 0 | 0 | 0 | 0 | buffHealth(turn=0,val=0.15,pct=1.0) | Tấn công vào mục tiêu thấp máu nhất, sát thương phổ thông |
| 7 | 7806 | D x 2 |  | 1 | 0 | 0 | 0 | 0 | loopAttack(turn=1,val=1.0,pct=0.88) | Tấn công đơn mục tiêu, có tỉ lệ tấn công thêm 1 lần nữa |
| 8 | 7807 | D-Front |  | 14 | 0 | 0 | 0 | 0 |  |  |
| 9 | 7808 | D-H |  | 3 | 0 | 0 | 0 | 0 |  | Tấn công hàng ngang quân địch |
| 10 | 7813 | Dũng - Đơn - % HP kill |  | 1 | 0 | 0 | 0 | 0 | hoiMau(turn=2,val=0.25,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 11 | 7815 | Dũng Đánh dọc |  | 2 | 0 | 0 | 0 | 0 |  | Tấn công hàng dọc |
| 12 | 7816 | Dũng Đánh ngẫu nhiên 2 |  | 5 | 0 | 0 | 0 | 2 | loopAttack(turn=1,val=1.0,pct=0.0) | Tấn công thêm 1 mục tiêu ngẫu nhiên, sát thương phổ thông |
| 13 | 7817 | Dũng Đánh ngẫu nhiên 3 |  | 5 | 0 | 0 | 0 | 3 |  |  |
| 14 | 7818 | Dũng Đánh tất cả |  | 4 | 0 | 0 | 0 | 0 |  | Tấn công tất cả mục tiêu |
| 15 | 7820 | Dũng Đơn Hồi máu min health |  | 1 | 15 | 0 | 2 | 0 | buffHealth(turn=1,val=0.25,pct=1.0) | Tấn công đơn mục tiêu, sát thương vật, hồi máu cho đồng minh thấp máu nhất bằng 25% sát thương gây ra |
| 16 | 7821 | T + H + Fire |  | 3 | 0 | 2 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công hàng ngang kẻ địch, thiêu đốt mục tiêu trong 2 lượt |
| 17 | 7827 | T + Đơn |  | 1 | 0 | 2 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương mưu lược |
| 18 | 7823 | T + Đơn + Fire |  | 1 | 0 | 2 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, thiêu đốt mục tiêu 2 lượt |
| 19 | 7830 | T-2-Stun |  | 5 | 0 | 2 | 0 | 1 | stunn(turn=1,val=0.0,pct=0.58) | Tấn công 1 mục tiêu mặc đinh và 1 mục tiêu ngẫu nhiên, có tỉ lệ làm choáng trong 1 lượt |
| 20 | 7832 | Trí + Dọc + Buff máu |  | 2 | 0 | 2 | 2 | 0 | buffHealth(turn=0,val=0.2,pct=0.6) |  |
| 21 | 7833 | Trí + Giảm Thủ - đơn |  | 1 | 0 | 2 | 0 | 0 | neftDefend(turn=2,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, giảm thủ 15% trong 2 lượt |
| 22 | 7834 | Trí + Hàng Trước + neft defend |  | 14 | 0 | 2 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=1.0) |  |
| 23 | 7843 | Trí Chiến Cổ Đội |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=0,val=34.0,pct=1.0); neftEnergy(turn=0,val=5.0,pct=1.0) | Tăng 34 sĩ khí cho toàn đội, giảm 5 sĩ khí toàn địch |
| 24 | 7844 | Trí Chu Du |  | 11 | 0 | 2 | 0 | 3 | bonusDamage(turn=3,val=0.75,pct=0.0) | Tấn công 3 mục tiêu ngẫu nhiên, sát thương mưu lược, tạo thêm 75% sát thương cho mục tiêu bị thiêu đốt |
| 25 | 7846 | Trí Liệt Thuật Sĩ |  | 4 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.35) | Có tỉ lệ làm choáng lên tất cả mục tiêu |
| 26 | 7847 | Trí Lương Thảo |  | 20 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho đồng minh xung quanh, bao gồm cả hàng chéo |
| 27 | 7849 | Trí Quân Lạc Đội |  | 4 | 0 | 2 | 1 | 0 | buffEnergy(turn=2,val=15.0,pct=1.0) | Hồi cho đồng minh 15 sĩ khí, tăng thêm 25 với mỗi kẻ địch bị tiêu diệt |
| 28 | 7850 | Trí Vũ Nữ |  | 6 | 21 | 2 | 1 | 1 | buffEnergy(turn=-1,val=0.0,pct=1.0) | Tăng 100 sĩ khí cho một đồng minh ngẫu nhiên ( không thể vượt quá 100 ) |
| 29 | 7851 | Trí Y Liệu |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công mưu |
| 30 | 7852 | Trí Đánh dọc |  | 2 | 0 | 2 | 0 | 0 |  | Tấn công theo hàng dọc, sát thương mưu lược |
| 31 | 7853 | Trí Đánh ngang |  | 3 | 0 | 2 | 0 | 0 |  | Tấn công hàng ngang kẻ địch, sát thương mưu lược |
| 32 | 7854 | Trí Đánh ngẫu nhiên 2 |  | 5 | 0 | 2 | 0 | 2 |  |  |
| 33 | 7856 | Trí Đánh tất cả |  | 4 | 0 | 2 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương mưu lược |
| 34 | 7855 | Trí Đánh tất cả Toxic |  | 4 | 0 | 2 | 0 | 0 | toxic(turn=2,val=0.15,pct=1.0) | Có tỉ lệ gây độc lên tất cả mục tiêu |
| 35 | 7857 | Trí Đánh đơn choáng |  | 1 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, gây choáng 1 lượt |
| 36 | 7858 | Trí Đơn Hồi máu min health |  | 1 | 15 | 2 | 2 | 0 | buffHealth(turn=1,val=0.5,pct=1.0) | Tấn công đơn mục tiêu, hồi 50% máu cho đồng minh thấp máu nhất dựa trên sát thương gây ra |
| 37 | 6696 | Toàn Diện Xuất Kích - | Toàn Diện Xuất Kích | 4 | 0 | 1 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương phép |
| 38 | 6681 | Phép_đơn | Toàn Diện Xuất Kích | 1 | 0 | 1 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương phép |
| 39 | 7790 | 0 Dũng - đơn - bỏ qua giáp |  | 1 | 0 | 0 | 0 | 0 | neftDefend(turn=-1,val=0.2,pct=0.0) | Tấn công đơn mục tiêu, bỏ qua 1 phần giáp, sát thương vật |
| 40 | 7794 | 0 Dũng - đơn không thể hồi nộ |  | 1 | 0 | 0 | 0 | 0 | returnEnergy(turn=-1,val=0.0,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 41 | 7792 | 0 Dũng - đơn - giảm giáp |  | 1 | 0 | 0 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông |
| 42 | 7791 | 0 Dũng - đơn - cirt hồi nộ |  | 1 | 0 | 0 | 0 | 0 | returnEnergy(turn=0,val=50.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương vật |
| 43 | 7793 | 0 Dũng - đơn - tăng dmg - giảm hp |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương vật |
| 44 | 6098 | Test Don Danh |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương vật |
| 45 | 7824 | T + Đơn + buff khiên |  | 1 | 5 | 2 | 2 | 1 | reduceDamage(turn=1,val=-0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, nếu vượt qua 15% máu tối đa của mục tiêu, tạo khiên xanh cho ngẫu nhiên 1 đồng minh ngoại trừ bản thân |
| 46 | 7789 | 0 Dũng - đơn + dmg toxic |  | 1 | 0 | 0 | 0 | 0 | bonusDamage(turn=4,val=0.5,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 47 | 7819 | Dũng Đơn Hồi máu front |  | 1 | 14 | 0 | 2 | 0 | buffHealth(turn=1,val=0.25,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông, hồi máu cho đồng minh hàng trước bằng 25% sát thương gây ra |
| 48 | 7859 | Trí_ đơn_ stun_giảm máu |  | 1 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.63); neftHealth(turn=0,val=0.2,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, tỉ lệ gây choáng 1 lượt đồng thời giảm 20% máu hiện tại của bản thân |
| 49 | 7814 | Dũng Đánh dọc toxic |  | 2 | 0 | 0 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.3) | Tấn công hàng dọc, có tỉ lệ gây độc cho kẻ địch |
| 50 | 7788 | 0 Dũng - tử thần tb |  | 1 | 0 | 0 | 0 | 0 | neftHealth(turn=0,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông |
| 51 | 7842 | Trí All thạch thần |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=-5,val=0.12,pct=20.0) | Tấn công tất cả mục tiêu, hồi cho đồng minh 20 sĩ khí khi gây nhiều hơn 12% sát thương với mỗi kẻ địch |
| 52 | 7836 | Trí + Thủ All |  | 4 | 0 | 2 | 1 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tăng 15% thủ cho đồng minh trong 1 lươt |
| 53 | 7822 | T + Min health + loop |  | 15 | 0 | 2 | 0 | 0 | loopAttack(turn=2,val=10.0,pct=1.0) | Tấn công mục tiêu thấp máu nhất, nếu tiêu diệt mục tiêu, hành động thêm 1 lần |
| 54 | 7835 | Trí + Random 1 + toxic |  | 11 | 0 | 2 | 0 | 1 | toxic(turn=2,val=0.15,pct=1.0) | Tấn công ngẫu nhiên 1 mục tiêu và gây độc trong 2 lượt |
| 55 | 7826 | T + Đơn + sau + giảm nộ |  | 17 | 0 | 2 | 0 | 0 | neftEnergy(turn=0,val=30.0,pct=1.0) | Tấn công đơn mục tiêu phía sau, giảm 30 nộ |
| 56 | 7828 | T - Giáng hộ quân |  | 4 | 0 | 2 | 0 | 0 | neftDefend(turn=1,val=0.1,pct=1.0) | Giảm 10% phòng thủ của tất cả kẻ địch trong 1 lượt |
| 57 | 7811 | Dũng - nguyên nhung nỗ |  | 1 | 0 | 0 | 0 | 0 | bonusDamage(turn=10,val=0.35,pct=0.0) | Tấn công đơn mục tiêu, mỗi lần tấn công sát thương tăng thêm 35% |
| 58 | 7840 | Trí + vân vũ |  | 6 | 0 | 2 | 0 | 2 | neftEnergy(turn=-2,val=0.5,pct=1.0); bonusDamage(turn=0,val=2.0,pct=0.0) | Tấn công ngẫu nhiên 2 mục tiêu có thể nhận sĩ khí, giảm 50% sĩ khí của đối phương, hoặc tấn công mục tiêu mặc định và gây thêm 1 lần x2 sát thương mưu lược |
| 59 | 7829 | T - tinh tế |  | 2 | 0 | 2 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0); bonusDamage(turn=11,val=1.0,pct=0.0) | Tấn công hàng dọc quân địch, sát thương mưu lược, mục tiêu phía sau bị choáng 1 lượt, càng ít mục tiêu, sát thương càng lớn |
| 60 | 7839 | Trí + hàng trước |  | 14 | 0 | 2 | 0 | 0 |  | Tấn công hàng trước kẻ địch, sát thương mưu lược |
| 61 | 7809 | Dũng - Nỏ thần gia cát |  | 13 | 0 | 0 | 0 | 0 | bonusDamage(turn=12,val=0.05,pct=0.0) | Tấn công hàng dọc và hàng ngang, sát thương phổ thông, và 5% máu tối đa của mục tiêu |
| 62 | 7837 | Trí + Thủy nguyệt tế sư |  | 4 | 0 | 2 | 1 | 0 | buffCounter(turn=10,val=0.35,pct=1.0) | Tăng 20% né tránh và xóa tất cả hiệu ứng bất lợi cho đồng minh |
| 63 | 7831 | Trí + Am Anh Te Su |  | 4 | 0 | 2 | 1 | 0 | buffCounter(turn=11,val=0.25,pct=1.0) | Tăng 25% sát thương, tỉ lệ bạo kích và minh mẫn cho đồng minh |
| 64 | 7810 | Dũng - liệt hỏa địch nỗ |  | 11 | 0 | 0 | 0 | 1 | fire(turn=2,val=0.0,pct=0.35) | Tấn công mục tiêu ngẫu nhiên, sát thương phổ thông |
| 65 | 7812 | Dũng - phích lịch nỗ pháo |  | 4 | 0 | 0 | 0 | 7 |  | Bắn ra 7 viên đạn vào các kẻ địch ngẫu nhiên, sát thương phổ thông |
| 66 | 7803 | D - Khiên man |  | 3 | 0 | 0 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=0.6); bonusDamage(turn=11,val=1.0,pct=0.0) | Tấn công hàng ngang quân địch, có tỉ lệ giảm phòng thủ, sát thương phổ thông, càng ít mục tiêu, sát thương càng lớn |
| 67 | 7804 | D - Oanh thiên pháo |  | 23 | 0 | 0 | 0 | 0 | bonusDamage(turn=15,val=2.0,pct=0.0) | Tấn công theo hàng chéo, gây thêm 1 lần sát thương lên những mục tiêu bị ảnh hưởng |
| 68 | 7805 | D - chấn thiên pháo |  | 4 | 0 | 0 | 0 | 0 | bonusDamage(turn=2,val=0.65,pct=1.0) | Tấn công tất cả mục tiêu, sát thương phổ thông kèm theo một phần công mưu lược |
| 69 | 7848 | Trí Quan Y |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công mưu |
| 70 | 7845 | Trí Hiệu giác đội |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=10,val=50.0,pct=1.0); neftEnergy(turn=10,val=30.0,pct=1.0) | Tăng tối đa 50 sĩ khí cho đồng minh, và giảm tối đa 30 sĩ khí kẻ địch, dựa trên % máu của bản thân |
| 71 | 7838 | Trí + dọc + phép |  | 2 | 0 | 2 | 0 | 0 | bonusDamage(turn=1,val=0.1,pct=1.0) | Tấn công theo hàng dọc, sát thương mưu lược cộng thêm 1 phần công phép |
| 72 | 7841 | Trí - Huyết Tế Tự |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=2,val=1.0,pct=1.0); neftHealth(turn=0,val=0.15,pct=1.0); bonusDamage(turn=0,val=0.3,pct=0.0) | Bản thân mất 15% máu hiện tại, hồi máu cho tất cả đồng minh dựa trên công mưu và tăng 30% sát thương trong 1 lượt |
| 73 | 7825 | T + Đơn + hồi 100 nộ |  | 1 | 0 | 2 | 0 | 0 | returnEnergy(turn=1111,val=66.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, hồi 100 sĩ khí |

## Danh sách Kỹ năng (`DataGame.kyNangs`) (`55` mục)

| # | `pid` | `m_Name` | Tên | `attackType` | `buffType` | `damageType` | `attackKind` | `numTarget` | Hiệu ứng (`effects`) | Mô tả |
|---:|---:|---|---|---:|---:|---:|---:|---:|---|---|
| 0 | | *(Trống)* | | | | | | | | |
| 1 | 6707 | Ám Độ Trần Thương - | Ám Độ Trần Thương | 2 | 0 | 1 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0) | Tấn công hàng dọc quân địch, sát thương phép, mục tiêu phía sau bị choáng 1 lượt |
| 2 | 6708 | Điệu Hổ Ly Sơn | Điệu hổ ly sơn | 3 | 0 | 1 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.5) | Tấn công hàng ngang kẻ địch, 50% khiến mục tiêu trúng độc trong 1 lượt |
| 3 | 6709 | Đoạt Lộ Truy Tung - | Đoạt Lộ Truy Tung | 1 | 0 | 1 | 0 | 0 | neftEnergy(turn=-1,val=0.0,pct=1.0); returnEnergy(turn=1,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, giảm sĩ khí của đối phương về 0, hồi 100 sĩ khí khi tiêu diệt kẻ địch |
| 4 | 6711 | Đột Kích Trong Đêm - | Đột Kích Trong Đêm | 17 | 0 | 1 | 0 | 0 | neftEnergy(turn=0,val=30.0,pct=1.0) | Tấn công đơn mục tiêu hàng sau, giảm 30 sĩ khí |
| 5 | 6712 | Ảnh Tử Truy Kích - | Ảnh Tử Truy Kích | 1 | 0 | 1 | 0 | 0 | loopAttack(turn=0,val=0.0,pct=0.8) | Sát thương đơn mục tiêu, có tỉ lệ cao gây thêm 1 lần sát thương |
| 6 | 6660 | Bắt Giặc Bắt Tướng | Bắt Giặc Bắt Tướng | 18 | 0 | 1 | 0 | 0 |  | Tấn công hàng dọc có nhiều kẻ địch nhất, sát thương phép |
| 7 | 6661 | Bội Thủy Phấn Chiến | Bội Thủy Phấn Chiến | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, hồi 100 điểm nộ |
| 8 | 6684 | Phản Khách Vi Chủ | Phản Khách Vi Chủ | 1 | 0 | 1 | 0 | 3 | neftEnergy(turn=0,val=35.0,pct=1.0); neftDefend(turn=1,val=0.15,pct=1.0); returnEnergy(turn=0,val=35.0,pct=1.0) | Tấn công đơn mục tiêu, hút 35 sĩ khí |
| 9 | 6662 | Cuồng Nộ Chi Sư - | Cuồng Nộ Chi Sư | 1 | 0 | 1 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phép |
| 10 | 6664 | Cửu Tiêu Phích Lịch - | Cửu Tiêu Phích Lịch | 4 | 0 | 1 | 0 | 0 | toxic(turn=2,val=0.15,pct=0.3); bonusDamage(turn=0,val=0.5,pct=1.0) | Tấn công tất cả mục tiêu, có tỉ lệ đào binh, một phần công thường được thêm vào sát thương chiến pháp |
| 11 | 6665 | Dương Đông Kích Tây - | Dương Đông Kích Tây | 3 | 0 | 1 | 0 | 0 |  | Tấn công hàng ngang quân địch, sát thương phép |
| 12 | 6666 | Hiệu Lệnh Thiên Hạ - | Hiệu Lệnh Thiên Hạ | 8 | 0 | 1 | 2 | 0 | buffEnergy(turn=3,val=1.0,pct=1.0) | Tăng sĩ khí cho toàn thể đồng minh bằng lượng sĩ khí đang có |
| 13 | 6667 | Huyết Lộ Sát Cơ - | Huyết Lộ Sát Cơ | 1 | 0 | 1 | 0 | 0 | hoiMau(turn=2,val=0.25,pct=0.0) | Tấn công đơn mục tiêu, sát thương phép |
| 14 | 6669 | Hỏa Ảnh Xung Kích - | Hỏa Ảnh Xung Kích | 3 | 0 | 1 | 0 | 0 | fire(turn=2,val=0.0,pct=0.6); returnEnergy(turn=-2,val=50.0,pct=0.0) | Tấn công theo hàng ngang, có 50% khiến mục tiêu bị thiêu đốt, duy trì 2 lượt, hồi 50 sĩ khí với mỗi kẻ địch bị thiêu đốt. |
| 15 | 6671 | Khởi Nghĩa Công Kích - | Khởi Nghĩa Công Kích | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0); hoiMau(turn=1,val=0.0,pct=0.0) | Tấn công đơn mục tiêu, khôi phục binh lực bản thân, hồi 100 sĩ khí |
| 16 | 6672 | Kim Uy Hộ Thể - | Kim Uy Hộ Thể | 1 | 14 | 1 | 2 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép ,tăng 15% thủ cho đồng minh hàng trước trong 1 lượt |
| 17 | 6673 | Liệt Nhật Bôn Truy - | Liệt Nhật Bôn Truy | 20 | 0 | 1 | 0 | 0 | fire(turn=1,val=0.0,pct=0.4); returnEnergy(turn=-3,val=30.0,pct=0.0) | Tấn công mục tiêu và kẻ địch xung quanh, sát thương phép, 40% thiêu đốt 1 lượt, với mỗi kẻ địch đang bị thiêu đốt trên sân, hồi 30 sĩ khí |
| 18 | 6674 | Lăng Vân Chi Bộ | Ảnh Tử Truy Kích | 1 | 0 | 1 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phép, có 50% cơ hội tung thêm 1 lần kỹ năng |
| 19 | 6676 | Mật Tập Trận Hình - | Mật Tập Trận Hình | 1 | 0 | 1 | 2 | 0 | reduceDamage(turn=1,val=1.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, khiến bản thân ở trạng thái cố thủ, duy trì 1 lượt |
| 20 | 6677 | Ngọc Thạch Câu Phần - | Ngọc Thạch Câu Phần | 1 | 0 | 1 | 0 | 0 | neftHealth(turn=0,val=0.15,pct=1.0); loopAttack(turn=4,val=4.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu với sát thương lớn, bản thân mất 15% máu hiện tại, hồi 100 sĩ khí |
| 21 | 6678 | Nhất Tiễn Song Điêu - | Nhất Tiễn Song Điêu | 5 | 0 | 1 | 0 | 2 |  | Tấn công thêm 1 mục tiêu ngẫu nhiên |
| 22 | 6679 | Phong Diễm Cường Công - | Phong Diễm Cường Công | 1 | 0 | 1 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, thiêu đốt 2 lượt |
| 23 | 6680 | Phá Hậu Liên Hoàn - | Phá Hậu Liên Hoàn | 9 | 0 | 1 | 0 | 0 |  | Tấn công hàng sau quân địch, sát thương phép |
| 24 | 6682 | Phòng Ngự Phản Công - | Phòng Ngự Phản Công | 1 | 0 | 1 | 2 | 0 | buffDefend(turn=1,val=0.3,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) |  |
| 25 | 6683 | Phòng Thủ Phản Kích - | Phòng Thủ Phản Kích | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=3,val=0.5,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, tăng mạnh phản kích |
| 26 | 6684 | Phản Khách Vi Chủ | Phản Khách Vi Chủ | 1 | 0 | 1 | 0 | 3 | neftEnergy(turn=0,val=35.0,pct=1.0); neftDefend(turn=1,val=0.15,pct=1.0); returnEnergy(turn=0,val=35.0,pct=1.0) | Tấn công đơn mục tiêu, hút 35 sĩ khí |
| 27 | 6685 | Phản Loạn Công Kích - | Phản Loạn Công Kích | 1 | 0 | 1 | 0 | 0 | toxic(turn=2,val=0.12,pct=1.0); buffHealth(turn=1,val=0.0,pct=0.0); bonusDamage(turn=4,val=0.5,pct=0.0) | Tấn công đơn mục tiêu, sát thương phép, gây hiệu ứng độc trong 2 lượt |
| 28 | 6687 | Quân Uy Bách Chiến - TQ | Quân Uy Bách Chiến | 19 | 0 | 1 | 0 | 1 | neftHealth(turn=0,val=0.15,pct=1.0); neftEnergy(turn=0,val=120.0,pct=1.0) | Tấn công vào kẻ địch có sĩ khí cao nhất và giảm 120 sĩ khí của đối phương |
| 29 | 6688 | Rút Dây Động Rừng - | Rút Dây Động Rừng | 4 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.2) | Tất công tất cả mục tiêu, có tỉ lệ làm choáng mục tiêu 1 lượt |
| 30 | 6689 | Tam Quốc Vô Song - | Tam Quốc Vô Song | 5 | 0 | 1 | 0 | 2 | loopAttack(turn=1,val=1.0,pct=1.0) | Tấn công thêm 1 mục tiêu ngẫu nhiên, sát thương phép, sau đó hành động thêm 1 lần nữa |
| 31 | 6690 | Tam Đoạn Kích - | Tam Đoạn Kích | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=2,val=0.3,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, hồi 100 sĩ khí và tăng 30% né trong 1 lượt |
| 32 | 6691 | Thiên Hộ Chi Tâm - LB | Thiên Hộ Chi Tâm | 4 | 0 | 1 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công phép |
| 33 | 6692 | Thiên La Địa Võng - | Thiên La Địa Võng | 4 | 0 | 1 | 0 | 0 | neftDefend(turn=1,val=0.1,pct=0.75) | Tấn công tất cả mục tiêu, có tỉ lệ giảm phòng thủ |
| 34 | 6663 | Cửu Thiên Hộ Trận | Cửu Thiên Hộ Trận | 1 | 4 | 0 | 2 | 0 | neftHealth(turn=0,val=20.0,pct=1.0) | Tấn công tất cả mục tiêu, tăng 20% phòng thủ cho đồng minh trong 1 lượt |
| 35 | 6694 | Thiết Giáp Xung Phong - | Thiết Giáp Xung Phong | 14 | 0 | 1 | 0 | 0 |  | Tấn công hàng trước quân địch, sát thương phép |
| 36 | 6695 | Thập Diện Mai Phục - | Thập Diện Mai Phục | 1 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.75); returnEnergy(turn=0,val=35.0,pct=1.0) | Tấn công có tỉ lệ cao làm choáng đơn mục tiêu, hồi lại 35 sĩ khí |
| 37 | 6696 | Toàn Diện Xuất Kích - | Toàn Diện Xuất Kích | 4 | 0 | 1 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương phép |
| 38 | 6697 | Truy Phong Trảm Ảnh - Khảm Đao Kỵ | Truy Phong Trảm Ảnh | 4 | 0 | 1 | 0 | 0 | loopAttack(turn=2,val=0.0,pct=0.0); bonusDamage(turn=0,val=0.2,pct=1.0) | Tấn công đơn mục tiêu và thêm những mục tiêu bị hiệu ứng bất lợi, sát thương phép |
| 39 | 6698 | Truy Sát Vô Hạn - | Truy Sát Vô Hạn | 1 | 0 | 1 | 0 | 0 | loopAttack(turn=1,val=5.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=0.5) |  |
| 40 | 6701 | Trường Khu Trực Nhập - | Trường Khu Trực Nhập | 2 | 0 | 1 | 0 | 0 |  | Tấn công hàng dọc quân địch, sát thương phép |
| 41 | 6703 | Tả Kích Hữu Sát - | Tả Kích Hữu Sát | 7 | 0 | 1 | 0 | 0 |  | Tấn công mục tiêu và những kẻ địch xung quanh |
| 42 | 6704 | Tử Chiến Bất Khuất - | Tử Chiến Bất Khuất | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=1,val=0.2,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, tăng 20% chống đỡ, lấy bản thân làm mục tiêu, hồi lại 100 sĩ khí |
| 43 | 6705 | Vô Phong Loạn Vũ - | Vô Phong Loạn Vũ | 4 | 0 | 1 | 0 | 0 |  | Tấn công thêm tất kẻ địch có hiệu ứng bất lợi |
| 44 | 6706 | Xuyên Tâm Liệt Tiễn - | Xuyên Tâm Liệt Tiễn | 15 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=1.0) | Tấn công vào mục tiêu thấp máu nhất và làm choáng mục tiêu, sát thương phép |
| 45 | 6693 | Thiên thần thủ hộ | Thiên Thần Thủ Hộ | 4 | 0 | 1 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công phép |
| 46 | 6700 | Trường Khu Trực Nhập - crit hồi nộ | Dương Đông Kích Tây | 3 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=50.0,pct=1.0) | Tấn công hàng ngang quân địch, sát thương phép |
| 47 | 6710 | Đoạt mệnh vô thanh | Đoạt Mệnh Vô Thanh | 5 | 0 | 1 | 0 | 3 | bonusDamage(turn=5,val=0.15,pct=0.0) | Tấn công 3 mục tiêu ngẫu nhiên, kết liễu khi kẻ địch dưới 15% máu |
| 48 | 6675 | Mã Đạp Thiên Lý | Mã Đạp Thiên Lý | 2 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công hàng dọc mục tiêu, sát thương phép, hồi 100 điểm nộ |
| 49 | 6702 | Trần Thương liên tục | Trần Thương Liên Tục | 2 | 0 | 1 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công hàng dọc quân địch, sát thương phép, mục tiêu phía sau bị choáng 1 lượt, hồi 100 sĩ khí |
| 50 | 6668 | Huyền Vũ Tuyệt Sát | Huyền Vũ Hộ Thể | 4 | 1 | 1 | 2 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tấn công tất cả mục tiêu, sát thương phép |
| 51 | 7796 | Cuồng nộ ma pháp | Cuồng nộ ma pháp | 14 | 0 | 2 | 0 | 0 | bonusDamage(turn=100,val=1.5,pct=0.0) | Tấn công hàng trước kẻ địch, gây thêm 1 lần sát thương dựa trên lính hiện tại của mục tiêu, sát thương mưu lược |
| 52 | 6699 | Truy kích Vô Hạn | Hỏa Diệm Truy Kích | 11 | 0 | 1 | 0 | 1 | fire(turn=2,val=0.0,pct=0.75); loopAttack(turn=3,val=4.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=0.88) | Tấn công mục tiêu ngẫu nhiên, có tỉ lệ tấn công chiến pháp liên tục |
| 53 | 6686 | Quy Giáp Trận Hình | Quy Giáp Hộ Trận | 1 | 4 | 1 | 2 | 0 |  | Tấn công đơn mục tiêu, sát thương phép, tạo khiên trắng cho tất cả đồng minh |
| 54 | 6670 | Hỗn Nguyên Trảm | Hỗn Nguyên Trảm | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=1111,val=100.0,pct=1.0); bonusDamage(turn=2,val=2.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương chiến pháp cộng thêm công mưu lược, hồi 100 sĩ khí |

## Danh sách `AttackData` (`sharedassets0.assets`) (`126` mục)

| # | `pid` | `m_Name` | Tên | `attackType` | `buffType` | `damageType` | `attackKind` | `numTarget` | Hiệu ứng (`effects`) | Mô tả |
|---:|---:|---|---|---:|---:|---:|---:|---:|---|---|
| 0 | 6098 | Test Don Danh |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương vật |
| 1 | 6660 | Bắt Giặc Bắt Tướng | Bắt Giặc Bắt Tướng | 18 | 0 | 1 | 0 | 0 |  | Tấn công hàng dọc có nhiều kẻ địch nhất, sát thương phép |
| 2 | 6661 | Bội Thủy Phấn Chiến | Bội Thủy Phấn Chiến | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, hồi 100 điểm nộ |
| 3 | 6662 | Cuồng Nộ Chi Sư - | Cuồng Nộ Chi Sư | 1 | 0 | 1 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phép |
| 4 | 6663 | Cửu Thiên Hộ Trận | Cửu Thiên Hộ Trận | 1 | 4 | 0 | 2 | 0 | neftHealth(turn=0,val=20.0,pct=1.0) | Tấn công tất cả mục tiêu, tăng 20% phòng thủ cho đồng minh trong 1 lượt |
| 5 | 6664 | Cửu Tiêu Phích Lịch - | Cửu Tiêu Phích Lịch | 4 | 0 | 1 | 0 | 0 | toxic(turn=2,val=0.15,pct=0.3); bonusDamage(turn=0,val=0.5,pct=1.0) | Tấn công tất cả mục tiêu, có tỉ lệ đào binh, một phần công thường được thêm vào sát thương chiến pháp |
| 6 | 6665 | Dương Đông Kích Tây - | Dương Đông Kích Tây | 3 | 0 | 1 | 0 | 0 |  | Tấn công hàng ngang quân địch, sát thương phép |
| 7 | 6666 | Hiệu Lệnh Thiên Hạ - | Hiệu Lệnh Thiên Hạ | 8 | 0 | 1 | 2 | 0 | buffEnergy(turn=3,val=1.0,pct=1.0) | Tăng sĩ khí cho toàn thể đồng minh bằng lượng sĩ khí đang có |
| 8 | 6667 | Huyết Lộ Sát Cơ - | Huyết Lộ Sát Cơ | 1 | 0 | 1 | 0 | 0 | hoiMau(turn=2,val=0.25,pct=0.0) | Tấn công đơn mục tiêu, sát thương phép |
| 9 | 6668 | Huyền Vũ Tuyệt Sát | Huyền Vũ Hộ Thể | 4 | 1 | 1 | 2 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tấn công tất cả mục tiêu, sát thương phép |
| 10 | 6669 | Hỏa Ảnh Xung Kích - | Hỏa Ảnh Xung Kích | 3 | 0 | 1 | 0 | 0 | fire(turn=2,val=0.0,pct=0.6); returnEnergy(turn=-2,val=50.0,pct=0.0) | Tấn công theo hàng ngang, có 50% khiến mục tiêu bị thiêu đốt, duy trì 2 lượt, hồi 50 sĩ khí với mỗi kẻ địch bị thiêu đốt. |
| 11 | 6670 | Hỗn Nguyên Trảm | Hỗn Nguyên Trảm | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=1111,val=100.0,pct=1.0); bonusDamage(turn=2,val=2.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương chiến pháp cộng thêm công mưu lược, hồi 100 sĩ khí |
| 12 | 6671 | Khởi Nghĩa Công Kích - | Khởi Nghĩa Công Kích | 1 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0); hoiMau(turn=1,val=0.0,pct=0.0) | Tấn công đơn mục tiêu, khôi phục binh lực bản thân, hồi 100 sĩ khí |
| 13 | 6672 | Kim Uy Hộ Thể - | Kim Uy Hộ Thể | 1 | 14 | 1 | 2 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép ,tăng 15% thủ cho đồng minh hàng trước trong 1 lượt |
| 14 | 6673 | Liệt Nhật Bôn Truy - | Liệt Nhật Bôn Truy | 20 | 0 | 1 | 0 | 0 | fire(turn=1,val=0.0,pct=0.4); returnEnergy(turn=-3,val=30.0,pct=0.0) | Tấn công mục tiêu và kẻ địch xung quanh, sát thương phép, 40% thiêu đốt 1 lượt, với mỗi kẻ địch đang bị thiêu đốt trên sân, hồi 30 sĩ khí |
| 15 | 6674 | Lăng Vân Chi Bộ | Ảnh Tử Truy Kích | 1 | 0 | 1 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phép, có 50% cơ hội tung thêm 1 lần kỹ năng |
| 16 | 6675 | Mã Đạp Thiên Lý | Mã Đạp Thiên Lý | 2 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công hàng dọc mục tiêu, sát thương phép, hồi 100 điểm nộ |
| 17 | 6676 | Mật Tập Trận Hình - | Mật Tập Trận Hình | 1 | 0 | 1 | 2 | 0 | reduceDamage(turn=1,val=1.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, khiến bản thân ở trạng thái cố thủ, duy trì 1 lượt |
| 18 | 6677 | Ngọc Thạch Câu Phần - | Ngọc Thạch Câu Phần | 1 | 0 | 1 | 0 | 0 | neftHealth(turn=0,val=0.15,pct=1.0); loopAttack(turn=4,val=4.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu với sát thương lớn, bản thân mất 15% máu hiện tại, hồi 100 sĩ khí |
| 19 | 6678 | Nhất Tiễn Song Điêu - | Nhất Tiễn Song Điêu | 5 | 0 | 1 | 0 | 2 |  | Tấn công thêm 1 mục tiêu ngẫu nhiên |
| 20 | 6679 | Phong Diễm Cường Công - | Phong Diễm Cường Công | 1 | 0 | 1 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, thiêu đốt 2 lượt |
| 21 | 6680 | Phá Hậu Liên Hoàn - | Phá Hậu Liên Hoàn | 9 | 0 | 1 | 0 | 0 |  | Tấn công hàng sau quân địch, sát thương phép |
| 22 | 6681 | Phép_đơn | Toàn Diện Xuất Kích | 1 | 0 | 1 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương phép |
| 23 | 6682 | Phòng Ngự Phản Công - | Phòng Ngự Phản Công | 1 | 0 | 1 | 2 | 0 | buffDefend(turn=1,val=0.3,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) |  |
| 24 | 6683 | Phòng Thủ Phản Kích - | Phòng Thủ Phản Kích | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=3,val=0.5,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, tăng mạnh phản kích |
| 25 | 6684 | Phản Khách Vi Chủ | Phản Khách Vi Chủ | 1 | 0 | 1 | 0 | 3 | neftEnergy(turn=0,val=35.0,pct=1.0); neftDefend(turn=1,val=0.15,pct=1.0); returnEnergy(turn=0,val=35.0,pct=1.0) | Tấn công đơn mục tiêu, hút 35 sĩ khí |
| 26 | 6685 | Phản Loạn Công Kích - | Phản Loạn Công Kích | 1 | 0 | 1 | 0 | 0 | toxic(turn=2,val=0.12,pct=1.0); buffHealth(turn=1,val=0.0,pct=0.0); bonusDamage(turn=4,val=0.5,pct=0.0) | Tấn công đơn mục tiêu, sát thương phép, gây hiệu ứng độc trong 2 lượt |
| 27 | 6686 | Quy Giáp Trận Hình | Quy Giáp Hộ Trận | 1 | 4 | 1 | 2 | 0 |  | Tấn công đơn mục tiêu, sát thương phép, tạo khiên trắng cho tất cả đồng minh |
| 28 | 6687 | Quân Uy Bách Chiến - TQ | Quân Uy Bách Chiến | 19 | 0 | 1 | 0 | 1 | neftHealth(turn=0,val=0.15,pct=1.0); neftEnergy(turn=0,val=120.0,pct=1.0) | Tấn công vào kẻ địch có sĩ khí cao nhất và giảm 120 sĩ khí của đối phương |
| 29 | 6688 | Rút Dây Động Rừng - | Rút Dây Động Rừng | 4 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.2) | Tất công tất cả mục tiêu, có tỉ lệ làm choáng mục tiêu 1 lượt |
| 30 | 6689 | Tam Quốc Vô Song - | Tam Quốc Vô Song | 5 | 0 | 1 | 0 | 2 | loopAttack(turn=1,val=1.0,pct=1.0) | Tấn công thêm 1 mục tiêu ngẫu nhiên, sát thương phép, sau đó hành động thêm 1 lần nữa |
| 31 | 6690 | Tam Đoạn Kích - | Tam Đoạn Kích | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=2,val=0.3,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương phép, hồi 100 sĩ khí và tăng 30% né trong 1 lượt |
| 32 | 6691 | Thiên Hộ Chi Tâm - LB | Thiên Hộ Chi Tâm | 4 | 0 | 1 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công phép |
| 33 | 6692 | Thiên La Địa Võng - | Thiên La Địa Võng | 4 | 0 | 1 | 0 | 0 | neftDefend(turn=1,val=0.1,pct=0.75) | Tấn công tất cả mục tiêu, có tỉ lệ giảm phòng thủ |
| 34 | 6693 | Thiên thần thủ hộ | Thiên Thần Thủ Hộ | 4 | 0 | 1 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công phép |
| 35 | 6694 | Thiết Giáp Xung Phong - | Thiết Giáp Xung Phong | 14 | 0 | 1 | 0 | 0 |  | Tấn công hàng trước quân địch, sát thương phép |
| 36 | 6695 | Thập Diện Mai Phục - | Thập Diện Mai Phục | 1 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.75); returnEnergy(turn=0,val=35.0,pct=1.0) | Tấn công có tỉ lệ cao làm choáng đơn mục tiêu, hồi lại 35 sĩ khí |
| 37 | 6696 | Toàn Diện Xuất Kích - | Toàn Diện Xuất Kích | 4 | 0 | 1 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương phép |
| 38 | 6697 | Truy Phong Trảm Ảnh - Khảm Đao Kỵ | Truy Phong Trảm Ảnh | 4 | 0 | 1 | 0 | 0 | loopAttack(turn=2,val=0.0,pct=0.0); bonusDamage(turn=0,val=0.2,pct=1.0) | Tấn công đơn mục tiêu và thêm những mục tiêu bị hiệu ứng bất lợi, sát thương phép |
| 39 | 6698 | Truy Sát Vô Hạn - | Truy Sát Vô Hạn | 1 | 0 | 1 | 0 | 0 | loopAttack(turn=1,val=5.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=0.5) |  |
| 40 | 6699 | Truy kích Vô Hạn | Hỏa Diệm Truy Kích | 11 | 0 | 1 | 0 | 1 | fire(turn=2,val=0.0,pct=0.75); loopAttack(turn=3,val=4.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=0.88) | Tấn công mục tiêu ngẫu nhiên, có tỉ lệ tấn công chiến pháp liên tục |
| 41 | 6700 | Trường Khu Trực Nhập - crit hồi nộ | Dương Đông Kích Tây | 3 | 0 | 1 | 0 | 0 | returnEnergy(turn=0,val=50.0,pct=1.0) | Tấn công hàng ngang quân địch, sát thương phép |
| 42 | 6701 | Trường Khu Trực Nhập - | Trường Khu Trực Nhập | 2 | 0 | 1 | 0 | 0 |  | Tấn công hàng dọc quân địch, sát thương phép |
| 43 | 6702 | Trần Thương liên tục | Trần Thương Liên Tục | 2 | 0 | 1 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công hàng dọc quân địch, sát thương phép, mục tiêu phía sau bị choáng 1 lượt, hồi 100 sĩ khí |
| 44 | 6703 | Tả Kích Hữu Sát - | Tả Kích Hữu Sát | 7 | 0 | 1 | 0 | 0 |  | Tấn công mục tiêu và những kẻ địch xung quanh |
| 45 | 6704 | Tử Chiến Bất Khuất - | Tử Chiến Bất Khuất | 1 | 0 | 1 | 2 | 0 | buffCounter(turn=1,val=0.2,pct=1.0); returnEnergy(turn=0,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, tăng 20% chống đỡ, lấy bản thân làm mục tiêu, hồi lại 100 sĩ khí |
| 46 | 6705 | Vô Phong Loạn Vũ - | Vô Phong Loạn Vũ | 4 | 0 | 1 | 0 | 0 |  | Tấn công thêm tất kẻ địch có hiệu ứng bất lợi |
| 47 | 6706 | Xuyên Tâm Liệt Tiễn - | Xuyên Tâm Liệt Tiễn | 15 | 0 | 1 | 0 | 0 | stunn(turn=1,val=0.0,pct=1.0) | Tấn công vào mục tiêu thấp máu nhất và làm choáng mục tiêu, sát thương phép |
| 48 | 6707 | Ám Độ Trần Thương - | Ám Độ Trần Thương | 2 | 0 | 1 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0) | Tấn công hàng dọc quân địch, sát thương phép, mục tiêu phía sau bị choáng 1 lượt |
| 49 | 6708 | Điệu Hổ Ly Sơn | Điệu hổ ly sơn | 3 | 0 | 1 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.5) | Tấn công hàng ngang kẻ địch, 50% khiến mục tiêu trúng độc trong 1 lượt |
| 50 | 6709 | Đoạt Lộ Truy Tung - | Đoạt Lộ Truy Tung | 1 | 0 | 1 | 0 | 0 | neftEnergy(turn=-1,val=0.0,pct=1.0); returnEnergy(turn=1,val=100.0,pct=1.0) | Tấn công đơn mục tiêu, giảm sĩ khí của đối phương về 0, hồi 100 sĩ khí khi tiêu diệt kẻ địch |
| 51 | 6710 | Đoạt mệnh vô thanh | Đoạt Mệnh Vô Thanh | 5 | 0 | 1 | 0 | 3 | bonusDamage(turn=5,val=0.15,pct=0.0) | Tấn công 3 mục tiêu ngẫu nhiên, kết liễu khi kẻ địch dưới 15% máu |
| 52 | 6711 | Đột Kích Trong Đêm - | Đột Kích Trong Đêm | 17 | 0 | 1 | 0 | 0 | neftEnergy(turn=0,val=30.0,pct=1.0) | Tấn công đơn mục tiêu hàng sau, giảm 30 sĩ khí |
| 53 | 6712 | Ảnh Tử Truy Kích - | Ảnh Tử Truy Kích | 1 | 0 | 1 | 0 | 0 | loopAttack(turn=0,val=0.0,pct=0.8) | Sát thương đơn mục tiêu, có tỉ lệ cao gây thêm 1 lần sát thương |
| 54 | 7788 | 0 Dũng - tử thần tb |  | 1 | 0 | 0 | 0 | 0 | neftHealth(turn=0,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông |
| 55 | 7789 | 0 Dũng - đơn + dmg toxic |  | 1 | 0 | 0 | 0 | 0 | bonusDamage(turn=4,val=0.5,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 56 | 7790 | 0 Dũng - đơn - bỏ qua giáp |  | 1 | 0 | 0 | 0 | 0 | neftDefend(turn=-1,val=0.2,pct=0.0) | Tấn công đơn mục tiêu, bỏ qua 1 phần giáp, sát thương vật |
| 57 | 7791 | 0 Dũng - đơn - cirt hồi nộ |  | 1 | 0 | 0 | 0 | 0 | returnEnergy(turn=0,val=50.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương vật |
| 58 | 7792 | 0 Dũng - đơn - giảm giáp |  | 1 | 0 | 0 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông |
| 59 | 7793 | 0 Dũng - đơn - tăng dmg - giảm hp |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương vật |
| 60 | 7794 | 0 Dũng - đơn không thể hồi nộ |  | 1 | 0 | 0 | 0 | 0 | returnEnergy(turn=-1,val=0.0,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 61 | 7795 | 0 Dũng - đơn |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phổ thông |
| 62 | 7796 | Cuồng nộ ma pháp | Cuồng nộ ma pháp | 14 | 0 | 2 | 0 | 0 | bonusDamage(turn=100,val=1.5,pct=0.0) | Tấn công hàng trước kẻ địch, gây thêm 1 lần sát thương dựa trên lính hiện tại của mục tiêu, sát thương mưu lược |
| 63 | 7797 | Cự Thụ Tiễn Tháp Xa |  | 1 | 0 | 0 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương phổ thông |
| 64 | 7798 | D + H + Stun |  | 3 | 0 | 0 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.16) | Tấn công hàng ngang kẻ địch, có tỉ lệ choáng |
| 65 | 7799 | D + all + fire |  | 4 | 0 | 0 | 0 | 0 | fire(turn=2,val=0.0,pct=0.33) | Tấn công tất cả mục tiêu, có tỉ lệ thiêu đốt trong 2 lượt |
| 66 | 7800 | D + dọc + fire crit |  | 2 | 0 | 0 | 0 | 0 | fire(turn=2,val=1.0,pct=0.0) | Tấn công hàng dọc kẻ địch, sát thương phổ thông, bạo kích thiêu đốt kẻ địch 2 lượt |
| 67 | 7801 | D + dọc + toxic |  | 2 | 0 | 0 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.5) |  |
| 68 | 7802 | D + minH |  | 15 | 0 | 0 | 0 | 0 | buffHealth(turn=0,val=0.15,pct=1.0) | Tấn công vào mục tiêu thấp máu nhất, sát thương phổ thông |
| 69 | 7803 | D - Khiên man |  | 3 | 0 | 0 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=0.6); bonusDamage(turn=11,val=1.0,pct=0.0) | Tấn công hàng ngang quân địch, có tỉ lệ giảm phòng thủ, sát thương phổ thông, càng ít mục tiêu, sát thương càng lớn |
| 70 | 7804 | D - Oanh thiên pháo |  | 23 | 0 | 0 | 0 | 0 | bonusDamage(turn=15,val=2.0,pct=0.0) | Tấn công theo hàng chéo, gây thêm 1 lần sát thương lên những mục tiêu bị ảnh hưởng |
| 71 | 7805 | D - chấn thiên pháo |  | 4 | 0 | 0 | 0 | 0 | bonusDamage(turn=2,val=0.65,pct=1.0) | Tấn công tất cả mục tiêu, sát thương phổ thông kèm theo một phần công mưu lược |
| 72 | 7806 | D x 2 |  | 1 | 0 | 0 | 0 | 0 | loopAttack(turn=1,val=1.0,pct=0.88) | Tấn công đơn mục tiêu, có tỉ lệ tấn công thêm 1 lần nữa |
| 73 | 7807 | D-Front |  | 14 | 0 | 0 | 0 | 0 |  |  |
| 74 | 7808 | D-H |  | 3 | 0 | 0 | 0 | 0 |  | Tấn công hàng ngang quân địch |
| 75 | 7809 | Dũng - Nỏ thần gia cát |  | 13 | 0 | 0 | 0 | 0 | bonusDamage(turn=12,val=0.05,pct=0.0) | Tấn công hàng dọc và hàng ngang, sát thương phổ thông, và 5% máu tối đa của mục tiêu |
| 76 | 7810 | Dũng - liệt hỏa địch nỗ |  | 11 | 0 | 0 | 0 | 1 | fire(turn=2,val=0.0,pct=0.35) | Tấn công mục tiêu ngẫu nhiên, sát thương phổ thông |
| 77 | 7811 | Dũng - nguyên nhung nỗ |  | 1 | 0 | 0 | 0 | 0 | bonusDamage(turn=10,val=0.35,pct=0.0) | Tấn công đơn mục tiêu, mỗi lần tấn công sát thương tăng thêm 35% |
| 78 | 7812 | Dũng - phích lịch nỗ pháo |  | 4 | 0 | 0 | 0 | 7 |  | Bắn ra 7 viên đạn vào các kẻ địch ngẫu nhiên, sát thương phổ thông |
| 79 | 7813 | Dũng - Đơn - % HP kill |  | 1 | 0 | 0 | 0 | 0 | hoiMau(turn=2,val=0.25,pct=0.0) | Tấn công đơn mục tiêu, sát thương vật |
| 80 | 7814 | Dũng Đánh dọc toxic |  | 2 | 0 | 0 | 0 | 0 | toxic(turn=1,val=0.15,pct=0.3) | Tấn công hàng dọc, có tỉ lệ gây độc cho kẻ địch |
| 81 | 7815 | Dũng Đánh dọc |  | 2 | 0 | 0 | 0 | 0 |  | Tấn công hàng dọc |
| 82 | 7816 | Dũng Đánh ngẫu nhiên 2 |  | 5 | 0 | 0 | 0 | 2 | loopAttack(turn=1,val=1.0,pct=0.0) | Tấn công thêm 1 mục tiêu ngẫu nhiên, sát thương phổ thông |
| 83 | 7817 | Dũng Đánh ngẫu nhiên 3 |  | 5 | 0 | 0 | 0 | 3 |  |  |
| 84 | 7818 | Dũng Đánh tất cả |  | 4 | 0 | 0 | 0 | 0 |  | Tấn công tất cả mục tiêu |
| 85 | 7819 | Dũng Đơn Hồi máu front |  | 1 | 14 | 0 | 2 | 0 | buffHealth(turn=1,val=0.25,pct=1.0) | Tấn công đơn mục tiêu, sát thương phổ thông, hồi máu cho đồng minh hàng trước bằng 25% sát thương gây ra |
| 86 | 7820 | Dũng Đơn Hồi máu min health |  | 1 | 15 | 0 | 2 | 0 | buffHealth(turn=1,val=0.25,pct=1.0) | Tấn công đơn mục tiêu, sát thương vật, hồi máu cho đồng minh thấp máu nhất bằng 25% sát thương gây ra |
| 87 | 7821 | T + H + Fire |  | 3 | 0 | 2 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công hàng ngang kẻ địch, thiêu đốt mục tiêu trong 2 lượt |
| 88 | 7822 | T + Min health + loop |  | 15 | 0 | 2 | 0 | 0 | loopAttack(turn=2,val=10.0,pct=1.0) | Tấn công mục tiêu thấp máu nhất, nếu tiêu diệt mục tiêu, hành động thêm 1 lần |
| 89 | 7823 | T + Đơn + Fire |  | 1 | 0 | 2 | 0 | 0 | fire(turn=2,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, thiêu đốt mục tiêu 2 lượt |
| 90 | 7824 | T + Đơn + buff khiên |  | 1 | 5 | 2 | 2 | 1 | reduceDamage(turn=1,val=-0.15,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, nếu vượt qua 15% máu tối đa của mục tiêu, tạo khiên xanh cho ngẫu nhiên 1 đồng minh ngoại trừ bản thân |
| 91 | 7825 | T + Đơn + hồi 100 nộ |  | 1 | 0 | 2 | 0 | 0 | returnEnergy(turn=1111,val=66.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, hồi 100 sĩ khí |
| 92 | 7826 | T + Đơn + sau + giảm nộ |  | 17 | 0 | 2 | 0 | 0 | neftEnergy(turn=0,val=30.0,pct=1.0) | Tấn công đơn mục tiêu phía sau, giảm 30 nộ |
| 93 | 7827 | T + Đơn |  | 1 | 0 | 2 | 0 | 0 |  | Tấn công đơn mục tiêu, sát thương mưu lược |
| 94 | 7828 | T - Giáng hộ quân |  | 4 | 0 | 2 | 0 | 0 | neftDefend(turn=1,val=0.1,pct=1.0) | Giảm 10% phòng thủ của tất cả kẻ địch trong 1 lượt |
| 95 | 7829 | T - tinh tế |  | 2 | 0 | 2 | 0 | 0 | stunn(turn=1,val=-1.0,pct=1.0); bonusDamage(turn=11,val=1.0,pct=0.0) | Tấn công hàng dọc quân địch, sát thương mưu lược, mục tiêu phía sau bị choáng 1 lượt, càng ít mục tiêu, sát thương càng lớn |
| 96 | 7830 | T-2-Stun |  | 5 | 0 | 2 | 0 | 1 | stunn(turn=1,val=0.0,pct=0.58) | Tấn công 1 mục tiêu mặc đinh và 1 mục tiêu ngẫu nhiên, có tỉ lệ làm choáng trong 1 lượt |
| 97 | 7831 | Trí + Am Anh Te Su |  | 4 | 0 | 2 | 1 | 0 | buffCounter(turn=11,val=0.25,pct=1.0) | Tăng 25% sát thương, tỉ lệ bạo kích và minh mẫn cho đồng minh |
| 98 | 7832 | Trí + Dọc + Buff máu |  | 2 | 0 | 2 | 2 | 0 | buffHealth(turn=0,val=0.2,pct=0.6) |  |
| 99 | 7833 | Trí + Giảm Thủ - đơn |  | 1 | 0 | 2 | 0 | 0 | neftDefend(turn=2,val=0.15,pct=1.0) | Tấn công đơn mục tiêu, giảm thủ 15% trong 2 lượt |
| 100 | 7834 | Trí + Hàng Trước + neft defend |  | 14 | 0 | 2 | 0 | 0 | neftDefend(turn=1,val=0.15,pct=1.0) |  |
| 101 | 7835 | Trí + Random 1 + toxic |  | 11 | 0 | 2 | 0 | 1 | toxic(turn=2,val=0.15,pct=1.0) | Tấn công ngẫu nhiên 1 mục tiêu và gây độc trong 2 lượt |
| 102 | 7836 | Trí + Thủ All |  | 4 | 0 | 2 | 1 | 0 | buffDefend(turn=1,val=0.15,pct=1.0) | Tăng 15% thủ cho đồng minh trong 1 lươt |
| 103 | 7837 | Trí + Thủy nguyệt tế sư |  | 4 | 0 | 2 | 1 | 0 | buffCounter(turn=10,val=0.35,pct=1.0) | Tăng 20% né tránh và xóa tất cả hiệu ứng bất lợi cho đồng minh |
| 104 | 7838 | Trí + dọc + phép |  | 2 | 0 | 2 | 0 | 0 | bonusDamage(turn=1,val=0.1,pct=1.0) | Tấn công theo hàng dọc, sát thương mưu lược cộng thêm 1 phần công phép |
| 105 | 7839 | Trí + hàng trước |  | 14 | 0 | 2 | 0 | 0 |  | Tấn công hàng trước kẻ địch, sát thương mưu lược |
| 106 | 7840 | Trí + vân vũ |  | 6 | 0 | 2 | 0 | 2 | neftEnergy(turn=-2,val=0.5,pct=1.0); bonusDamage(turn=0,val=2.0,pct=0.0) | Tấn công ngẫu nhiên 2 mục tiêu có thể nhận sĩ khí, giảm 50% sĩ khí của đối phương, hoặc tấn công mục tiêu mặc định và gây thêm 1 lần x2 sát thương mưu lược |
| 107 | 7841 | Trí - Huyết Tế Tự |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=2,val=1.0,pct=1.0); neftHealth(turn=0,val=0.15,pct=1.0); bonusDamage(turn=0,val=0.3,pct=0.0) | Bản thân mất 15% máu hiện tại, hồi máu cho tất cả đồng minh dựa trên công mưu và tăng 30% sát thương trong 1 lượt |
| 108 | 7842 | Trí All thạch thần |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=-5,val=0.12,pct=20.0) | Tấn công tất cả mục tiêu, hồi cho đồng minh 20 sĩ khí khi gây nhiều hơn 12% sát thương với mỗi kẻ địch |
| 109 | 7843 | Trí Chiến Cổ Đội |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=0,val=34.0,pct=1.0); neftEnergy(turn=0,val=5.0,pct=1.0) | Tăng 34 sĩ khí cho toàn đội, giảm 5 sĩ khí toàn địch |
| 110 | 7844 | Trí Chu Du |  | 11 | 0 | 2 | 0 | 3 | bonusDamage(turn=3,val=0.75,pct=0.0) | Tấn công 3 mục tiêu ngẫu nhiên, sát thương mưu lược, tạo thêm 75% sát thương cho mục tiêu bị thiêu đốt |
| 111 | 7845 | Trí Hiệu giác đội |  | 4 | 0 | 2 | 2 | 0 | buffEnergy(turn=10,val=50.0,pct=1.0); neftEnergy(turn=10,val=30.0,pct=1.0) | Tăng tối đa 50 sĩ khí cho đồng minh, và giảm tối đa 30 sĩ khí kẻ địch, dựa trên % máu của bản thân |
| 112 | 7846 | Trí Liệt Thuật Sĩ |  | 4 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.35) | Có tỉ lệ làm choáng lên tất cả mục tiêu |
| 113 | 7847 | Trí Lương Thảo |  | 20 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho đồng minh xung quanh, bao gồm cả hàng chéo |
| 114 | 7848 | Trí Quan Y |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công mưu |
| 115 | 7849 | Trí Quân Lạc Đội |  | 4 | 0 | 2 | 1 | 0 | buffEnergy(turn=2,val=15.0,pct=1.0) | Hồi cho đồng minh 15 sĩ khí, tăng thêm 25 với mỗi kẻ địch bị tiêu diệt |
| 116 | 7850 | Trí Vũ Nữ |  | 6 | 21 | 2 | 1 | 1 | buffEnergy(turn=-1,val=0.0,pct=1.0) | Tăng 100 sĩ khí cho một đồng minh ngẫu nhiên ( không thể vượt quá 100 ) |
| 117 | 7851 | Trí Y Liệu |  | 4 | 0 | 2 | 1 | 0 | buffHealth(turn=0,val=1.0,pct=1.0) | Hồi máu cho tất cả đồng minh dựa trên công mưu |
| 118 | 7852 | Trí Đánh dọc |  | 2 | 0 | 2 | 0 | 0 |  | Tấn công theo hàng dọc, sát thương mưu lược |
| 119 | 7853 | Trí Đánh ngang |  | 3 | 0 | 2 | 0 | 0 |  | Tấn công hàng ngang kẻ địch, sát thương mưu lược |
| 120 | 7854 | Trí Đánh ngẫu nhiên 2 |  | 5 | 0 | 2 | 0 | 2 |  |  |
| 121 | 7855 | Trí Đánh tất cả Toxic |  | 4 | 0 | 2 | 0 | 0 | toxic(turn=2,val=0.15,pct=1.0) | Có tỉ lệ gây độc lên tất cả mục tiêu |
| 122 | 7856 | Trí Đánh tất cả |  | 4 | 0 | 2 | 0 | 0 |  | Tấn công tất cả mục tiêu, sát thương mưu lược |
| 123 | 7857 | Trí Đánh đơn choáng |  | 1 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, gây choáng 1 lượt |
| 124 | 7858 | Trí Đơn Hồi máu min health |  | 1 | 15 | 2 | 2 | 0 | buffHealth(turn=1,val=0.5,pct=1.0) | Tấn công đơn mục tiêu, hồi 50% máu cho đồng minh thấp máu nhất dựa trên sát thương gây ra |
| 125 | 7859 | Trí_ đơn_ stun_giảm máu |  | 1 | 0 | 2 | 0 | 0 | stunn(turn=1,val=0.0,pct=0.63); neftHealth(turn=0,val=0.2,pct=1.0) | Tấn công đơn mục tiêu, sát thương mưu lược, tỉ lệ gây choáng 1 lượt đồng thời giảm 20% máu hiện tại của bản thân |
