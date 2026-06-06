# ⚡ HỆ THỐNG 100 NÂNG CẤP - SURVIVOR LITE: THỨC TỈNH ⚡

## 📖 Giới Thiệu

Một hệ thống game design hoàn chỉnh được xây dựng dựa trên **Lưới Đế Thích** (Indra's Net) từ Kinh Hoa Nghiêm Phật giáo. Mỗi nâng cấp là một viên ngọc phản chiếu toàn cảnh hệ thống, tạo nên sự liên kết mạng lưới giữa các kỹ năng.

### 🎯 Triết Lý Thiết Kế
- **Tính Không (Emptiness)**: Không có kỹ năng nào mạnh mẽ nếu bị tách rời
- **Duyên Khởi (Dependent Origination)**: Mỗi nâng cấp ảnh hưởng đến những cái khác
- **Synergy (Hiệp lực)**: Kết hợp 2 nâng cấp tạo sức mạnh lớn hơn tổng

---

## 📂 CẤU TRÚC FILE

```
📁 New folder/
├── 📄 Index.html              (Game chính - cần update)
├── 📄 upgrade-system.js       (100 nâng cấp + logic)
├── 📄 game-integration.js     (Kết nối nâng cấp vào game)
├── 📄 upgrades-catalog.html   (Xem tất cả 100 nâng cấp)
└── 📄 README.md              (File này)
```

---

## 🎮 HỆ THỐNG 100 NÂNG CẤP

### 📊 Phân Loại Theo Rarity (Độ Hiếm)

| # | Độ Hiếm | Màu | Mô Tả |
|---|---------|-----|-------|
| 1-2 | 🟫 Cơ bản | #8B7355 | Bonus nhỏ, dễ kiếm |
| 3-8 | 🟢 Bình thường | #22C55E | Bonus trung bình |
| 9-20 | 🔵 Hiếm | #3B82F6 | Bonus tốt |
| 21-30 | 🟣 Siêu hiếm | #A855F7 | Bonus mạnh |
| 31-35 | ⭐ Huyền thoại | #EAB308 | Bonus rất mạnh |
| 36-40 | 🔴 Siêu huyền thoại | #EF4444 | Bonus tối cao (Trade-off) |

### 🏆 6 Nhóm Chính

#### 1️⃣ **Nhóm Sinh Tồn & Nội Tại Cơ Bản (1-15)**
- **Trái Tim Sắt**: +20 Máu Tối Đa
- **Da Thuộc**: Giảm 5% sát thương nhận vào
- **Huyết Vị**: Hồi 1 HP mỗi 5 giây
- **Giày Gió**: +10% Tốc chạy
- **Nam Châm Hút**: +25% Phạm vi nhặt EXP

#### 2️⃣ **Nhóm Cường Hóa Súng/Kiếm Chính (16-35)**
- **Sắc Bén**: +15% Sát thương
- **Xuyên Thấu I/II**: Đạn xuyên qua mục tiêu
- **Đa Mục Tiêu I**: +1 tia bắn
- **Bạo Kích I/II**: Chí mạng x3
- **Đạn Theo Dõi**: Đạn tự nhắm mục tiêu

#### 3️⃣ **Nhóm Nguyên Tố & Hiệu Ứng Trúng Đích (36-55)**
- **Hỏa Công**: 20% tỷ lệ đốt cháy
- **Băng Giá**: Làm chậm quái 20%
- **Dây Chuyền Sét**: Đạn giật sang quái lân cận
- **Độc Tố**: Tạo bãi độc
- **Lôi Trận**: Giật 3 quái mỗi 5 giây

#### 4️⃣ **Nhóm Trợ Thủ & Vũ Khí Phụ - Orbitals (56-75)**
- **Kiếm Vệ Tinh I/II**: Thanh kiếm xoay quanh
- **Drone Laze**: Bắn laser xuyên thấu
- **Vệ Tinh Điện**: Dây chuyền sét giữa vệ tinh
- **Búa Tạ**: Đập xuống mỗi 5 giây
- **Mũi Tên Tự Vận**: Tự bay tìm mục tiêu

#### 5️⃣ **Nhóm Đột Biến & Lời Nguyền (76-90)** ⚠️
- **Khế Ước Quỷ Dữ**: +150% sát thương, nhưng HP = 1
- **Thời Gian Cát**: Mọi thứ chậm 20%
- **Giao Dịch Máu**: Exp x3 nhưng mất máu
- **Hội Chứng Tourette**: Không thể đứng im
- **Mắt Mù Tạm Thời**: Tầm nhìn hẹp nhưng luôn chí mạng

#### 6️⃣ **Nhóm Tương Tác Boss & Tối Thượng (91-100)**
- **Sát Thủ Khổng Lồ**: Sát thương lên Boss x2
- **Hào Quang Né Tránh**: Gần Boss +50% né tránh
- **Nạp Năng Lượng**: 100 EXP = Pháo Laze quét sạch
- **Lăng Kính Cổ Đại**: Đạn tách thành 5 tia
- **Cảnh Giới Vô Ngã (Niết Bàn)**: Bất tử 3s khi HP = 0

---

## ⌨️ PHÍM TẮT (CHỈ SỬ DỤNG CẢI)

| Phím | Tác Dụng | Chú Ý |
|------|---------|-------|
| **O** | Cấp ngay 1 nâng cấp Siêu Huyền Thoại | Chỉ devs |
| **I** | Cấp ngay 1 nâng cấp Huyền Thoại | Chỉ devs |
| **U** | Cấp ngay 1 nâng cấp Siêu Hiếm | Chỉ devs |
| **Y** | Cấp ngay 1 nâng cấp Hiếm | Chỉ devs |
| **T** | Cấp ngay 1 nâng cấp Bình Thường | Chỉ devs |
| **L** | Spawn 1 Boss mạnh | Chỉ devs |

---

## 📱 CÁCH SỬ DỤNG

### 1️⃣ Xem Toàn Bộ Nâng Cấp (Interactive Catalog)
```
Mở file: upgrades-catalog.html
```
**Tính năng:**
- ✅ Lọc theo độ hiếm
- ✅ Lọc theo loại (nhóm)
- ✅ Tìm kiếm theo tên
- ✅ Chọn nâng cấp (click vào card)
- ✅ Xem thống kê mix rarity

### 2️⃣ Chạy Game Với Upgrade System
```
Mở file: Index.html (sau khi cập nhật)
```
**Trong game:**
- Khi level up → Chọn 3 nâng cấp random
- Nhấn O/I/U/Y/T → Cấp dev-only upgrade
- Nhấn L → Spawn boss

### 3️⃣ Code Integration (Cho Developers)

**Thêm vào Index.html (trước `</body>`):**
```html
<!-- Upgrade System -->
<script src="upgrade-system.js"></script>
<script src="game-integration.js"></script>
<script>
    // Khi game init
    let game = new Game(); // Giả sử
    GameUpgradeIntegration.init(game);
</script>
```

**Khi level up, call:**
```javascript
const choices = GameUpgradeIntegration.upgradeSystem.getRandomUpgrades(3);
// Hiển thị 3 lựa chọn cho player
// Khi player chọn:
GameUpgradeIntegration.grantUpgrade(selectedUpgrade);
```

---

## 🔗 SYNERGY SYSTEM (Hiệp Lực)

Kết hợp 2+ nâng cấp để unlock bonus đặc biệt:

### Ví Dụ:
- **Hỏa Công (36) + Hỏa Vực I/II (41-42)** → "Lửa Rực Rỡ"
  - Bonus: +50% sát thương lửa
  
- **Băng Giá (37) + Băng Vực (43)** → "Tuyết Phủ Lạnh Giá"
  - Bonus: Quái chậm thêm 30%

*(Có thể mở rộng thêm Synergies)*

---

## ⚡ THIẾT KẾ GAME BALANCE

### Tỷ Lệ Rarity
```
Cơ bản:              13%  (13 items)
Bình thường:         22%  (22 items)
Hiếm:                22%  (22 items)
Siêu hiếm:           21%  (21 items)
Huyền thoại:         10%  (10 items)
Siêu huyền thoại:    12%  (12 items)
```

### Trade-off (Đánh Đổi)
Các nâng cấp "Lời Nguyền" (76-90) có bonus cao nhưng debuff đáng kể:
- Khế Ước Quỷ Dữ: +150% DMG nhưng HP = 1
- Thời Gian Cát: Mọi thứ chậm 20%
- Hội Chứng Tourette: Không thể đứng im

→ Tạo ra gameplay đầy kịch tính & chiến lược!

---

## 📊 THỐNG KÊ

| Chỉ số | Con số |
|--------|---------|
| Tổng nâng cấp | 100 |
| Nhóm | 6 |
| Orbitals (trợ thủ) | 20 |
| Lời nguyền | 15 |
| Phạm vi sát thương | +10% → +500% |
| Loại nguyên tố | 6 (Hỏa, Băng, Sét, Độc, Khí, Ánh sáng) |

---

## 🎨 ĐẶC ĐIỂM THIẾT KẾ

### Color System (Hệ Màu)
```
🟫 Cơ bản       → #8B7355 (Nâu)
🟢 Bình thường  → #22C55E (Xanh lá)
🔵 Hiếm         → #3B82F6 (Xanh dương)
🟣 Siêu hiếm    → #A855F7 (Tím)
⭐ Huyền thoại  → #EAB308 (Vàng)
🔴 Siêu huyền   → #EF4444 (Đỏ)
```

### Visual Feedback
- ✨ Pop-in animation khi nhận nâng cấp
- 🎯 Card hover effect
- 📍 Border glow theo rarity
- 📊 Live statistics update

---

## 💡 GỢI Ý MỞ RỘNG

1. **Thêm Upgrade Paths** (hành trình nâng cấp)
   - Combine 3 upgrade của cùng nhóm → Super upgrade

2. **Mở Rộng Synergies** (20+ combo)
   - Thiêu Mục + Kiếm → "Thanh Kiếm Lửa"

3. **Nemesis System** (hệ thống kẻ thù)
   - Upgrade này yếu nếu enemy có Upgrade khác

4. **Leaderboard** (bảng xếp hạng)
   - Ranking các combo tốt nhất

5. **Custom Upgrade Editor** (công cụ tạo upgrade)
   - Cho modders tạo nâng cấp riêng

---

## 📚 THAM KHẢO KIẾN THỨC

### Từ Vựng Game Design (English)
- **Synergy** (n): Sự hiệp lực, phối hợp
- **Trade-off** (n): Sự đánh đổi, thỏa hiệp
- **Proc** (Programmed Random Occurrence): Tỷ lệ kích hoạt tự động
- **Scaling** (n): Khả năng tăng mạnh theo lệnh cấp
- **Power Creep** (n): Hiện tượng game ngày càng dễ

### Kinh Tế Game
```
Upgrade Rarity (%) × Frequency of Use (%) = Perceived Value
```

### Lưới Đế Thích (Indra's Net)
Từ Kinh Hoa Nghiêm:
> "Mỗi viên ngọc trên lưới Đế Thích phản chiếu ánh sáng của vô vàn viên ngọc khác. 
> Tương tự như vậy, mỗi sự vật trong vũ trụ đều chứa đựng bản chất của mọi sự vật khác."

→ **Game Design Analog**: Mỗi upgrade ảnh hưởng đến toàn hệ thống, không có upgrade nào độc lập.

---

## 👨‍💻 ĐỐI TƯỢNG & CÁCH DÙNG (Code)

### Khởi tạo
```javascript
const upgradeSystem = new UpgradeSystem(game);
```

### Lấy ngẫu nhiên 3 nâng cấp
```javascript
const choices = upgradeSystem.getRandomUpgrades(3);
```

### Áp dụng nâng cấp
```javascript
upgradeSystem.applyUpgrade(upgrade);
```

### Kiểm tra synergies
```javascript
const synergies = upgradeSystem.getUpgradesSynergy();
console.log(synergies);
```

### Lấy thống kê
```javascript
const count = upgradeSystem.getUpgradeCount();
const names = upgradeSystem.getActiveUpgradesByName();
const legendary = upgradeSystem.getUpgradesByRarity(RARITY.LEGENDARY);
```

---

## 🐛 BÀI TOÁN BALANCE

### Vấn Đề Kinh Điển
1. **Pay-to-Win**: Upgrade mạnh nhất quá dễ lấy?
   - Solution: Huyền thoại có 10% drop, Siêu huyền 5%

2. **Meta Stale**: Các upgrade tốt nhất luôn được chọn?
   - Solution: Synergy system + Curse upgrades tạo build alternative

3. **Late Game Trivial**: Game quá dễ ở cuối?
   - Solution: Boss multiplier + Curse upgrade để keep challenge

---

## 📞 HỖ TRỢ & LIÊN HỆ

**Câu Hỏi Thường Gặp:**

**Q: Tôi có thể thêm nâng cấp không?**
A: Có! Thêm object vào mảng UPGRADES trong upgrade-system.js

**Q: Làm sao để test upgrade?**
A: Dùng phím tắt (O/I/U/Y/T) hoặc click card trong upgrades-catalog.html

**Q: Lưới Đế Thích là gì?**
A: Xem tệp này - phần "Tham Khảo Kiến Thức"

---

## ⭐ THÀNH TÍCH THIẾT KẾ

✅ 100 nâng cấp độc đáo
✅ 6 nhóm thematic
✅ 6 tầng rarity
✅ 20 orbitals (trợ thủ tự động)
✅ 15 curse upgrades (đấu đánh)
✅ Synergy system (hiệp lực)
✅ Developer mode keys (O/I/U/Y/T/L)
✅ Interactive catalog
✅ Color-coded UI
✅ Complete documentation

---

## 📝 LICENSE & CREDITS

**Made with ❤️ for Survivor Lite: Thức Tỉnh**

Inspired by:
- The Elder Scrolls: Skyrim (Perk System)
- Nuclear Throne (Mutation System)
- Binding of Isaac (Items Pool)
- Buddhist Philosophy: Indra's Net 🙏

---

**Last Updated**: 2026-05-24  
**Version**: 1.0  
**Status**: ✅ Complete & Balanced

*"Như tấm lưới Đế Thích với vô vàn viên ngọc, mỗi nâng cấp phản chiếu toàn cảnh. 
Không có kỹ năng nào tự nó mạnh, mà là sự phối hợp tạo sức mạnh vô hạn."* 🙏✨
