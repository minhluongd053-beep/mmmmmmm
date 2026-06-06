# 🎮 HỆ THỐNG 100 NÂNG CẤP - HƯỚNG DẪN CHI TIẾT

## 📊 SƠ ĐỒ KIẾN TRÚC

```
┌─────────────────────────────────────────────────────────┐
│           SURVIVOR LITE: THỨC TỈNH - GAME              │
│          (Index.html - Game chính)                      │
└──────────────────┬──────────────────────────────────────┘
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────────┐
│upgrade-      │  │game-         │  │upgrades-         │
│system.js     │  │integration.  │  │catalog.html      │
│              │  │js            │  │                  │
│• 100 upgrades│  │• Keybinds    │  │• Interactive UI  │
│• Logic       │  │• Game apply  │  │• Filter & Search │
│• Synergies   │  │• Stats       │  │• Catalog viewer  │
└──────────────┘  └──────────────┘  └──────────────────┘
```

## 🏗️ CẤU TRÚC TỮ DỮLIỆU

### Upgrade Object
```javascript
{
    id: 1-100,                          // ID duy nhất
    name: "Tên nâng cấp",              // Tiêu đề
    desc: "Mô tả hiệu ứng",            // Chi tiết
    rarity: RARITY.BASIC/NORMAL/...,   // Độ hiếm
    effect: {                          // Hiệu ứng game
        maxHp: 20,
        damage: 0.15,
        speed: 0.1,
        // ...
    },
    icon: "❤️"                         // Emoji icon
}
```

### Rarity Tiers
```
RARITY = {
    BASIC:           { name: 'Cơ bản',         color: '#8b7355' }
    NORMAL:          { name: 'Bình thường',    color: '#22c55e' }
    RARE:            { name: 'Hiếm',           color: '#3b82f6' }
    SUPER_RARE:      { name: 'Siêu hiếm',     color: '#a855f7' }
    LEGENDARY:       { name: 'Huyền thoại',    color: '#eab308' }
    SUPER_LEGENDARY: { name: 'Siêu huyền thoại', color: '#ef4444' }
}
```

## 📈 FLOW DIAGRAM - NHÂN VẬT LEVEL UP

```
┌──────────────────────┐
│   Đạt EXP cần lên LV │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────┐
│  Level Up Modal xuất hiện        │
│  UpgradeSystem.getRandomUpgrades │
│  (3 nâng cấp ngẫu nhiên)         │
└──────────┬───────────────────────┘
           │
       ┌───┴────┬────────┬────────┐
       ▼        ▼        ▼        ▼
    ┌──┐    ┌──┐    ┌──┐    Khác
    │#1│    │#2│    │#3│    (không chọn)
    └──┘    └──┘    └──┘
       │        │        │
       └────┬───┴────┬───┘
            ▼        ▼
     Player chọn 1  không chọn
            │
            ▼
  GameUpgradeIntegration
      .grantUpgrade()
            │
       ┌────┴────────────┐
       ▼                  ▼
   Áp dụng        Hiển thị thông báo
   Stats          ✨ Popup + Animation
```

## 🎯 RARITY DISTRIBUTION (XÁC SUẤT)

```
Khi player lên level, gặp 3 options ngẫu nhiên:

Cơ bản (13%)       🟫 ███░░░░░░░
Bình thường (22%)  🟢 ██████░░░░
Hiếm (22%)         🔵 ██████░░░░
Siêu hiếm (21%)    🟣 ██████░░░░
Huyền thoại (10%)  ⭐ ███░░░░░░░
Siêu huyền (12%)   🔴 ███░░░░░░░
```

**Xác suất nhận 3 option tất cả Huyền Thoại:**
```
(10%)³ = 0.1% (rất hiếm!)
```

## 🔑 KEYBOARD SHORTCUTS (DEV ONLY)

```
┌─────────┬──────────────────────────────────────┐
│  Key    │  Action                              │
├─────────┼──────────────────────────────────────┤
│  O      │ → Cấp 1 Super Legendary ngẫu nhiên   │
│  I      │ → Cấp 1 Legendary ngẫu nhiên        │
│  U      │ → Cấp 1 Super Rare ngẫu nhiên       │
│  Y      │ → Cấp 1 Rare ngẫu nhiên             │
│  T      │ → Cấp 1 Normal ngẫu nhiên           │
│  L      │ → Spawn 1 Boss (HP: 500, DMG: 50)   │
└─────────┴──────────────────────────────────────┘
```

## 🌳 UPGRADE TREE - MỐI LIÊN HỆ

```
SINH TỒN (1-15)
├── Máu: Trái Tim Sắt, Sinh Lực Khổng Lồ
├── Phòng thủ: Da Thuộc, Giáp Gai
├── Tốc độ: Giày Gió, Ý Chí Sinh Tồn
├── Nhặt: Nam Châm Hút, Tham Lam
└── Hồi: Huyết Vị, Hơi Thở Sâu

VŨ KHÍ (16-35)
├── Sát thương: Sắc Bén, Sát Thủ, Bạo Kích
├── Fire rate: Cuồng Nộ, Liên Hoàn
├── Xuyên thấu: Xuyên Thấu I, II, Kiếm Khí
├── Multi-target: Đa Mục Tiêu, Mắt Lưng
├── Special: Đạn Theo Dõi, Cú Đấm Thép
└── Kiến trúc: Súng Cặp, Đạn Phân Mảnh

NGUYÊN TỐ (36-55)
├── Hỏa: Hỏa Công, Hỏa Vực I/II
├── Băng: Băng Giá, Băng Vực
├── Sét: Dây Chuyền Sét, Lôi Trận, Vệ Tinh Điện
├── Độc: Độc Tố
├── Gió: Gió Lốc
├── Area: Đất Rung, Hút Thủy, Sương Mù
└── Tầm nhìn: Tĩnh Tại

ORBITAL (56-75)
├── Kiếm: Kiếm Vệ Tinh I/II
├── Missile: Rìu Parabol, Phi Tiêu Nảy
├── Bomb: Bom Hẹn Giờ, Quả Lắc Cảm Tử
├── Energy: Drone Laze, Sách Phép, Vệ Tinh Điện
├── Physical: Búa Tạ, Cưa Máy, Bumerang
└── Harvest: Dơi Gác Đêm

LỜI NGUYỀN (76-90) ⚠️
├── High Risk: Khế Ước, Hội Chứng Tourette
├── Debuff: Thời Gian Cát, Mắt Mù
├── Size: Người Khổng Lồ, Dạng Tí Hon
├── Cost: Giao Dịch Máu, Ví Rỗng
└── Rng: Hộp Pandora, Ký Sinh Trùng

BOSS (91-100)
├── Damage: Sát Thủ Khổng Lồ, Báo Thù
├── Defense: Hào Quang Né Tránh
├── Utility: Nạp Năng Lượng, Phản Lực
├── Marking: Dấu Ấn Thợ Săn
└── Ultimate: Lăng Kính, Niết Bàn, Mưa Tinh Thạch
```

## 💥 SYNERGY EXAMPLES (VÍ DỤ HIỆP LỰC)

```
COMBO 1: "Lửa Rực Rỡ" 🔥
├── Hỏa Công (#36)        +50% DMG Lửa
├── Hỏa Vực I (#41)       Vòng lửa xung quanh
├── Hỏa Vực II (#42)      Vòng lửa to gấp đôi
└── BONUS: Tất cả enemy trong vòng lửa nhận +50% DMG

COMBO 2: "Tuyết Phủ Lạnh Giá" ❄️
├── Băng Giá (#37)        Làm chậm 20%
├── Băng Vực (#43)        Vòng làm chậm
└── BONUS: Quái chậm thêm 30%, không thể chạy khỏi

COMBO 3: "Tái Sinh Niết Bàn" 🌸
├── Cảnh Giới Vô Ngã (#100)  Bất tử 3s
├── Hút Hồn (#51)            Hồi máu khi giết
└── BONUS: Trong 3s bất tử, kill được enemy thì auto-revive

COMBO 4: "Nuke Chain" ⚡
├── Dây Chuyền Sét (#38)     Giật sang lân cận
├── Lôi Trận (#44)           Random 3 target
├── Vệ Tinh Điện (#62)       Auto chain
└── BONUS: Chain có thể loop vô hạn!

COMBO 5: "Wall Bounce Hell" 🪨
├── Phản Lực Tường (#94)     Bounce vào viền
├── Xuyên Thấu II (#19)      Không giảm DMG
└── BONUS: Enemy bounce vào tường nhận 2x DMG

```

## 📐 STAT SCALING FORMULA

```
Final Damage = Base Damage × (1 + Σ Damage Upgrades) × Critical Multiplier

Ví dụ:
- Base: 10 DMG
- Sắc Bén (+15%): 10 × 1.15 = 11.5
- Bạo Kích I (+10% crit): 11.5 × (1.1 crit chance)
- Bạo Kích II (3x crit): 11.5 × 3 = 34.5 DMG crit!
```

## 🎮 GAMEPLAY LOOP

```
┌─────────────────────────────────────┐
│ 1. Bắt đầu Game (Cấp 1)             │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 2. Tìm Enemy & Pickup EXP            │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 3. Đạt EXP threshold → Level Up      │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 4. Chọn 1 từ 3 Upgrade              │
│    (Modal screen)                    │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 5. Áp dụng Upgrade Effects           │
│    • Stat tăng                       │
│    • New ability unlock              │
│    • Synergy check                   │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 6. Power tăng → Có thể đánh mạnh hơn │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│ 7. Quay lại Step 2 (Level 2)        │
│    Repeat...                         │
└─────────────────────────────────────┘

Game Over nếu:
• HP = 0 (trừ khi có Niết Bàn)
• Bị quái vây hoàn toàn
• Game time quá lâu (Thời Gian Cát)
```

## 🔀 DECISION TREE - CHỌN UPGRADE

```
Player nhân Level Up

    │ Có Hỏa Công?
    ├─ YES → Hiển thị Hỏa Vực I/II để combo
    ├─ NO  → Có Sát Thương cao?
    │       ├─ YES → Suggest Bạo Kích I/II
    │       ├─ NO  → Suggest Sắc Bén
    │
    │ Máu thấp?
    ├─ YES (< 50%) → Suggest Sinh Tồn upgrades
    │
    │ Curse upgrades được chưa?
    └─ NO → Suggest cân nhắc nạp 1 Curse
         (high risk, high reward)
```

## 📊 BALANCE METRICS

### Damage Output
```
Low Damage Build:    5 DMG/sec  (No weapon upgrades)
Normal Build:        20 DMG/sec (5+ weapon upgrades)
Optimized Build:     100+ DMG/sec (15+ upgrades + synergy)
Curse Build:         500+ DMG/sec (Khế Ước Quỷ Dữ + others)
```

### Survivability
```
Glass Cannon:    20 HP, 500% DMG (Khế Ước)
Balanced:        100 HP, 100% DMG (Normal progression)
Tank:            300 HP, 50% DMG (Sinh Lực Khổng Lồ + )
Immortal:        ∞ HP, 0 DMG (Niết Bàn loop)
```

### Time to Kill Boss
```
Weak build:     5+ minutes
Average:        2-3 minutes
Optimized:      30-60 seconds
Broken:         1-2 seconds (Lûi Trận chain)
```

## 🎨 COLOR PSYCHOLOGY

```
🟫 Cơ bản (Brown)      → Earth, stability, foundation
🟢 Bình thường (Green) → Growth, healing, nature
🔵 Hiếm (Blue)         → Calm, intelligence, trust
🟣 Siêu hiếm (Purple)  → Magic, mystery, power
⭐ Huyền thoại (Gold)  → Legendary, wealth, divine
🔴 Siêu huyền (Red)    → Danger, power, curse, passion
```

## 🚀 OPTIMIZATION TIPS

**Để có Build Mạnh:**
1. Lên Cấp nhanh → Nhặt EXP bằng Nam Châm Hút
2. Tập trung vào 1 Nguyên Tố → Kiếm Combo Bonus
3. Kết hợp Weapon + Orbital → Stacking DMG
4. 1-2 Curse Upgrades → Risk/Reward balance
5. Sinh Tồn đủ → Không chết là được

## 📱 UI/UX FEATURES

```
upgrades-catalog.html:
┌──────────────────────────────┐
│ Filter  │ Search  │ Category │
├──────────────────────────────┤
│ [Card] [Card] [Card] [Card]  │
│ [Card] [Card] [Card] [Card]  │
│ [Card] [Card] [Card] [Card]  │
│ ...                          │
└──────────────────────────────┘

Game Level Up Modal:
┌──────────────────────────────┐
│   ⭐ LEVEL UP! ⭐             │
├──────────────────────────────┤
│ Chọn 1 trong 3:              │
│ [#5] [#42] [#88]             │
│ Upgrade 1 | Upgrade 2 | ...  │
└──────────────────────────────┘
```

---

**Hệ thống này được thiết kế dựa trên:**
- Game Design: Synergy + Trade-off
- Buddhist Philosophy: Indra's Net (Lưới Đế Thích)
- Psychology: Color theory + Progression systems

*"Mỗi viên ngọc là cả vũ trụ, mỗi sự vật chứa đựng vô vàn sự vật khác." 🙏✨*
