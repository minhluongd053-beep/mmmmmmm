// ===== HỆ THỐNG 100 NÂNG CẤP - SURVIVOR LITE =====
// Lưới Đế Thích: Mỗi nâng cấp là một viên ngọc phản chiếu toàn cảnh hệ thống

const RARITY = {
    BASIC: { name: 'Cơ bản', color: '#8b7355', bgColor: 'rgba(139, 115, 85, 0.2)', borderColor: '#8b7355' },
    NORMAL: { name: 'Bình thường', color: '#22c55e', bgColor: 'rgba(34, 197, 94, 0.2)', borderColor: '#22c55e' },
    RARE: { name: 'Hiếm', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.2)', borderColor: '#3b82f6' },
    SUPER_RARE: { name: 'Siêu hiếm', color: '#a855f7', bgColor: 'rgba(168, 85, 247, 0.2)', borderColor: '#a855f7' },
    LEGENDARY: { name: 'Huyền thoại', color: '#eab308', bgColor: 'rgba(234, 179, 8, 0.2)', borderColor: '#eab308' },
    SUPER_LEGENDARY: { name: 'Siêu huyền thoại', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.2)', borderColor: '#ef4444' }
};

const UPGRADES = [
    // === 1. NHÓM SINH TỒN & NỘI TẠI CƠ BẢN (1-15) ===
    { id: 1, name: 'Trái Tim Sắt', desc: '+20 Máu Tối Đa', rarity: RARITY.BASIC, effect: { maxHp: 20 }, icon: '❤️' },
    { id: 2, name: 'Da Thuộc', desc: 'Giảm 5% sát thương nhận vào', rarity: RARITY.BASIC, effect: { damageReduction: 0.05 }, icon: '🛡️' },
    { id: 3, name: 'Huyết Vị', desc: 'Hồi 1 HP mỗi 5 giây', rarity: RARITY.BASIC, effect: { regen: 1, regenInterval: 5 }, icon: '🩸' },
    { id: 4, name: 'Giày Gió', desc: '+10% Tốc chạy', rarity: RARITY.BASIC, effect: { speed: 0.1 }, icon: '👟' },
    { id: 5, name: 'Đai Lực Sĩ', desc: '+15% Lực đẩy lùi quái', rarity: RARITY.BASIC, effect: { knockback: 0.15 }, icon: '💪' },
    { id: 6, name: 'Mắt Cú', desc: 'Camera zoom out, nhìn được xa hơn 10%', rarity: RARITY.BASIC, effect: { visionRange: 0.1 }, icon: '🦉' },
    { id: 7, name: 'Nam Châm Hút', desc: '+25% Phạm vi nhặt EXP', rarity: RARITY.BASIC, effect: { expRange: 0.25 }, icon: '🧲' },
    { id: 8, name: 'Năng Lượng Trẻ', desc: 'Giảm 10% thời gian hồi chiêu (Q)', rarity: RARITY.BASIC, effect: { abilitySpeed: 0.1 }, icon: '⚡' },
    { id: 9, name: 'Giáp Gai', desc: 'Phản lại 10% sát thương khi bị quái chạm', rarity: RARITY.BASIC, effect: { thorns: 0.1 }, icon: '🔱' },
    { id: 10, name: 'Ý Chí Sinh Tồn', desc: 'Khi máu dưới 20%, tăng 50% tốc chạy', rarity: RARITY.NORMAL, effect: { survivalSpeed: 0.5, survivalThreshold: 0.2 }, icon: '🔥' },
    { id: 11, name: 'Ảo Ảnh', desc: '5% tỷ lệ né tránh hoàn toàn đòn đánh', rarity: RARITY.NORMAL, effect: { dodge: 0.05 }, icon: '👻' },
    { id: 12, name: 'Tham Lam', desc: 'Tăng 10% lượng EXP nhận được từ ngọc', rarity: RARITY.NORMAL, effect: { expMulti: 0.1 }, icon: '💎' },
    { id: 13, name: 'Bền Bỉ', desc: 'Kéo dài thời gian tác dụng của kỹ năng Q', rarity: RARITY.NORMAL, effect: { abilityDuration: 0.5 }, icon: '⏱️' },
    { id: 14, name: 'Sinh Lực Khổng Lồ', desc: 'Máu x1.5, nhưng tốc chạy giảm 10%', rarity: RARITY.NORMAL, effect: { maxHp: 50, speed: -0.1, hpMulti: 1.5 }, icon: '🐘' },
    { id: 15, name: 'Hơi Thở Sâu', desc: 'Kháng các hiệu ứng làm chậm từ Boss', rarity: RARITY.RARE, effect: { slowImmunity: true }, icon: '🌬️' },

    // === 2. NHÓM CƯỜNG HÓA SÚNG/KIẾM CHÍNH (16-35) ===
    { id: 16, name: 'Sắc Bén', desc: '+15% Sát thương đòn đánh', rarity: RARITY.NORMAL, effect: { damage: 0.15 }, icon: '🔪' },
    { id: 17, name: 'Cuồng Nộ', desc: '+10% Tốc độ bắn/chém', rarity: RARITY.NORMAL, effect: { fireRate: 0.1 }, icon: '😤' },
    { id: 18, name: 'Xuyên Thấu I', desc: 'Đạn/Kiếm xuyên qua 1 mục tiêu', rarity: RARITY.RARE, effect: { piercing: 1 }, icon: '💥' },
    { id: 19, name: 'Xuyên Thấu II', desc: 'Xuyên mục tiêu không bị giảm sát thương', rarity: RARITY.RARE, effect: { piercing: 2, pierceNoDmgLoss: true }, icon: '🎯' },
    { id: 20, name: 'Đa Mục Tiêu I', desc: 'Bắn/Chém thêm 1 tia', rarity: RARITY.RARE, effect: { projectiles: 1 }, icon: '🌟' },
    { id: 21, name: 'Mắt Lưng', desc: 'Bắn thêm 1 viên đạn về phía sau lưng', rarity: RARITY.RARE, effect: { backShot: 1 }, icon: '👀' },
    { id: 22, name: 'Đạn Nảy', desc: 'Đạn bật nảy vào tường hoặc quái lân cận', rarity: RARITY.RARE, effect: { ricochet: true }, icon: '🪀' },
    { id: 23, name: 'Đạn Khổng Lồ', desc: 'Kích thước đạn to gấp đôi', rarity: RARITY.RARE, effect: { projectileSize: 2 }, icon: '⚪' },
    { id: 24, name: 'Bạo Kích I', desc: '+10% Tỷ lệ chí mạng', rarity: RARITY.RARE, effect: { critChance: 0.1 }, icon: '⚔️' },
    { id: 25, name: 'Bạo Kích II', desc: 'Sát thương chí mạng tăng từ 2x lên 3x', rarity: RARITY.SUPER_RARE, effect: { critDamage: 3 }, icon: '💫' },
    { id: 26, name: 'Trọng Lực', desc: 'Bắn trúng đẩy quái lùi xa hơn', rarity: RARITY.RARE, effect: { knockback: 0.3 }, icon: '🌌' },
    { id: 27, name: 'Sát Thủ', desc: 'Tăng 30% sát thương lên quái dưới 30% máu', rarity: RARITY.RARE, effect: { executionDamage: 0.3, executionThreshold: 0.3 }, icon: '🗡️' },
    { id: 28, name: 'Đạn Theo Dõi', desc: 'Đạn bay bẻ cong nhẹ về phía quái gần nhất', rarity: RARITY.SUPER_RARE, effect: { homing: true, homingStrength: 0.5 }, icon: '🎪' },
    { id: 29, name: 'Cú Đấm Thép', desc: 'Phát bắn thứ 3 luôn là chí mạng', rarity: RARITY.SUPER_RARE, effect: { thirdShotCrit: true }, icon: '🥊' },
    { id: 30, name: 'Súng Cặp', desc: 'Bắn 2 viên song song thay vì chùm tia', rarity: RARITY.SUPER_RARE, effect: { dualShot: true, projectiles: 1 }, icon: '🔫' },
    { id: 31, name: 'Đạn Phân Mảnh', desc: 'Trúng địch vỡ ra 3 mảnh nhỏ xung quanh', rarity: RARITY.SUPER_RARE, effect: { shatter: 3 }, icon: '💣' },
    { id: 32, name: 'Kiếm Khí', desc: 'Vũ khí cận chiến bắn ra sóng âm đi xuyên thấu', rarity: RARITY.SUPER_RARE, effect: { swordBeam: true, piercing: 1 }, icon: '🌊' },
    { id: 33, name: 'Tốc Chiến', desc: 'Tốc độ bay của đạn nhanh hơn 50%', rarity: RARITY.SUPER_RARE, effect: { projectileSpeed: 0.5 }, icon: '💨' },
    { id: 34, name: 'Đạn Chì', desc: 'Đạn bay chậm rùa bò nhưng sát thương x3', rarity: RARITY.SUPER_RARE, effect: { projectileSpeed: -0.7, damageMulti: 3 }, icon: '🪨' },
    { id: 35, name: 'Liên Hoàn', desc: '10% tỷ lệ đòn đánh lặp lại lập tức (Double cast)', rarity: RARITY.LEGENDARY, effect: { doubleShot: 0.1 }, icon: '🔁' },

    // === 3. NHÓM NGUYÊN TỐ & HIỆU ỨNG TRÚNG ĐỈA (36-55) ===
    { id: 36, name: 'Hỏa Công', desc: '20% tỷ lệ đốt cháy quái, rút máu trong 3s', rarity: RARITY.NORMAL, effect: { burn: { chance: 0.2, damage: 1, duration: 3 } }, icon: '🔥' },
    { id: 37, name: 'Băng Giá', desc: 'Đạn làm chậm quái 20% trong 2s', rarity: RARITY.NORMAL, effect: { chill: { slow: 0.2, duration: 2 } }, icon: '❄️' },
    { id: 38, name: 'Dây Chuyền Sét', desc: 'Đạn trúng địch giật sét sang 1 quái bên cạnh', rarity: RARITY.RARE, effect: { chain: 1 }, icon: '⚡' },
    { id: 39, name: 'Độc Tố', desc: 'Đánh trúng tạo một bãi độc nhỏ dưới chân quái', rarity: RARITY.RARE, effect: { poison: { damage: 2, duration: 5 } }, icon: '☠️' },
    { id: 40, name: 'Gió Lốc', desc: 'Đòn đánh có tỷ lệ hất tung/đẩy văng quái ra xa', rarity: RARITY.RARE, effect: { knockup: 0.15 }, icon: '🌪️' },
    { id: 41, name: 'Hỏa Vực I', desc: 'Tạo vòng lửa nhỏ cháy quanh người', rarity: RARITY.RARE, effect: { aura: { type: 'fire', radius: 80, damage: 1 } }, icon: '🔆' },
    { id: 42, name: 'Hỏa Vực II', desc: 'Tăng kích thước vòng lửa lên gấp đôi', rarity: RARITY.RARE, effect: { aura: { type: 'fire', radius: 160, damage: 2 } }, icon: '🌅' },
    { id: 43, name: 'Băng Vực', desc: 'Vòng hào quang làm chậm tất cả quái tiến lại gần', rarity: RARITY.RARE, effect: { aura: { type: 'slow', radius: 150, slow: 0.3 } }, icon: '❄️' },
    { id: 44, name: 'Lôi Trận', desc: 'Cứ 5s giật sét ngẫu nhiên 3 con quái trên màn hình', rarity: RARITY.SUPER_RARE, effect: { lightning: { targets: 3, interval: 5, damage: 5 } }, icon: '⚡' },
    { id: 45, name: 'Ánh Sáng Thánh', desc: 'Cột sáng chói lóa từ trên trời rơi xuống ngẫu nhiên', rarity: RARITY.SUPER_RARE, effect: { holyLight: { damage: 8, duration: 4 } }, icon: '✨' },
    { id: 46, name: 'Sương Mù', desc: 'Đạn bay để lại vệt sương mù gây sát thương theo thời gian', rarity: RARITY.SUPER_RARE, effect: { mist: { damage: 1, range: 100, duration: 4 } }, icon: '🌫️' },
    { id: 47, name: 'Tinh Đấu', desc: 'Mỗi 10s triệu hồi thiên thạch đập xuống đất', rarity: RARITY.SUPER_RARE, effect: { meteorStrike: { interval: 10, damage: 10, count: 5 } }, icon: '☄️' },
    { id: 48, name: 'Khiên Phản Hệ', desc: 'Lớp khiên chặn 1 đòn, khi vỡ gây nổ sát thương', rarity: RARITY.SUPER_RARE, effect: { shield: { damage: 5, cooldown: 8 } }, icon: '🛡️' },
    { id: 49, name: 'Đất Rung', desc: 'Dùng kỹ năng Q gây sóng xung kích toàn bản đồ', rarity: RARITY.SUPER_RARE, effect: { earthquake: { radius: 9999, damage: 15 } }, icon: '📍' },
    { id: 50, name: 'Hút Thủy', desc: 'Quả cầu nước trôi chậm, hút quái vào tâm', rarity: RARITY.SUPER_RARE, effect: { waterPull: { force: 2, radius: 150 } }, icon: '💧' },
    { id: 51, name: 'Hút Hồn', desc: '5% tỷ lệ hồi 1 HP khi giết quái', rarity: RARITY.RARE, effect: { lifeSteal: 0.05 }, icon: '🦇' },
    { id: 52, name: 'Ma Trảo', desc: 'Cánh tay bóng tối tự động cào quái ở gần nhất', rarity: RARITY.RARE, effect: { shadowArm: { damage: 3, range: 120, interval: 1.5 } }, icon: '👁️' },
    { id: 53, name: 'Lưỡi Hái Kẻ Tử Thần', desc: 'Quét một vòng tròn siêu rộng mỗi 4s', rarity: RARITY.LEGENDARY, effect: { deathSweep: { radius: 400, damage: 20, interval: 4 } }, icon: '💀' },
    { id: 54, name: 'Hỗn Độn', desc: 'Đạn đổi màu ngẫu nhiên, gây hiệu ứng nguyên tố ngẫu nhiên', rarity: RARITY.LEGENDARY, effect: { chaos: true }, icon: '🌈' },
    { id: 55, name: 'Tĩnh Tại', desc: 'Đứng im 2 giây sẽ được buff x2 sát thương', rarity: RARITY.RARE, effect: { stillness: { damageBuff: 2, duration: 2, standStill: 2 } }, icon: '🧘' },

    // === 4. NHÓM TRỢ THỦ & VŨ KHÍ PHỤ (ORBITALS) (56-75) ===
    { id: 56, name: 'Kiếm Vệ Tinh I', desc: '1 thanh kiếm xoay quanh người', rarity: RARITY.RARE, effect: { orbital: { type: 'sword', count: 1, damage: 2, speed: 5 } }, icon: '⚔️' },
    { id: 57, name: 'Kiếm Vệ Tinh II', desc: 'Tăng tốc độ quay và sát thương của kiếm', rarity: RARITY.RARE, effect: { orbital: { type: 'sword', count: 2, damage: 4, speed: 8 } }, icon: '🗡️' },
    { id: 58, name: 'Rìu Parabol', desc: 'Ném rìu hất lên cao và rớt xuống', rarity: RARITY.RARE, effect: { orbital: { type: 'axe', count: 1, damage: 5, arc: true } }, icon: '🪓' },
    { id: 59, name: 'Phi Tiêu Nảy', desc: 'Phóng phi tiêu tự nảy giữa các quái', rarity: RARITY.RARE, effect: { orbital: { type: 'ricochet', count: 3, damage: 2, bounces: 3 } }, icon: '🎯' },
    { id: 60, name: 'Bom Hẹn Giờ', desc: 'Thả mìn sau lưng khi đang di chuyển', rarity: RARITY.RARE, effect: { orbital: { type: 'bomb', count: 1, damage: 10, timeDelay: 3 } }, icon: '💣' },
    { id: 61, name: 'Drone Laze', desc: 'Triệu hồi Drone tự động bắn tia Laze xuyên thấu', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'drone', count: 1, damage: 3, laser: true, piercing: 1 } }, icon: '🤖' },
    { id: 62, name: 'Vệ Tinh Điện', desc: 'Các vệ tinh xoay quanh giật tia lửa điện vào nhau', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'lightning', count: 3, damage: 2, chainLightning: true } }, icon: '⚡' },
    { id: 63, name: 'Sách Phép Phù Thủy', desc: 'Quyển sách bay lơ lửng xả đạn xung quanh', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'spellbook', count: 1, damage: 3, projectiles: 8 } }, icon: '📖' },
    { id: 64, name: 'Bumerang', desc: 'Ném ra xa rồi quay về tay, x2 lượt sát thương', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'boomerang', count: 1, damage: 4, doubleHit: true } }, icon: '🪃' },
    { id: 65, name: 'Cưa Máy Lơ Lửng', desc: 'Lưỡi cưa bay lờ đờ nhưng gây sát thương liên tục', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'saw', count: 1, damage: 5, rapidHit: true } }, icon: '🪚' },
    { id: 66, name: 'Chông Sắt', desc: 'Cứ đi 10 bước rớt 1 cái bẫy chông sắt', rarity: RARITY.RARE, effect: { orbital: { type: 'spike', count: 1, damage: 3, dropPerStep: 10 } }, icon: '🔱' },
    { id: 67, name: 'Dơi Gác Đêm', desc: '1 con dơi bay đi cắn quái rồi tha EXP về cho bạn', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'bat', count: 1, damage: 2, expHarvest: true } }, icon: '🦇' },
    { id: 68, name: 'Tinh Linh Lửa', desc: 'Cầu lửa nhỏ bay ziczac quanh bản đồ', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'fireball', count: 5, damage: 2, zigzag: true } }, icon: '🔥' },
    { id: 69, name: 'Búa Tạ', desc: 'Chiếc búa khổng lồ đập xuống phía trước mặt mỗi 5s', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'hammer', count: 1, damage: 15, interval: 5 } }, icon: '🔨' },
    { id: 70, name: 'Phun Axit', desc: 'Ống phun xả chất lỏng hình quạt ra phía trước', rarity: RARITY.SUPER_RARE, effect: { orbital: { type: 'acid', count: 1, damage: 4, spreadAngle: 120 } }, icon: '🟨' },
    { id: 71, name: 'Súng Cối', desc: 'Bắn đạn vồng lên trời và rớt trúng đầu quái đông nhất', rarity: RARITY.LEGENDARY, effect: { orbital: { type: 'mortar', damage: 8, targeting: 'dense', arc: true } }, icon: '🎪' },
    { id: 72, name: 'Đĩa Bay Hút Máu', desc: 'Đĩa bay chiếu đèn xuống quái, hút máu truyền cho người chơi', rarity: RARITY.LEGENDARY, effect: { orbital: { type: 'disc', count: 1, damage: 5, lifeSteal: 0.3 } }, icon: '📀' },
    { id: 73, name: 'Âm Thanh Ma Quái', desc: 'Phát ra sóng âm làm choáng quái 1s định kỳ', rarity: RARITY.LEGENDARY, effect: { orbital: { type: 'sound', damage: 0, stun: 1, interval: 4 } }, icon: '🔊' },
    { id: 74, name: 'Mũi Tên Tự Vận', desc: 'Mũi tên tự bay tìm mục tiêu, không trượt', rarity: RARITY.LEGENDARY, effect: { orbital: { type: 'arrow', count: 5, damage: 3, homing: true } }, icon: '🏹' },
    { id: 75, name: 'Quả Lắc Cảm Tử', desc: 'Quả cầu gai bám theo người, sẽ tự nổ khi quái tụ tập đông', rarity: RARITY.LEGENDARY, effect: { orbital: { type: 'explosive', count: 1, damage: 20, triggerThreshold: 5 } }, icon: '💥' },

    // === 5. NHÓM ĐỘT BIẾN & LỜI NGUYỀN (RỦI RO CAO) (76-90) ===
    { id: 76, name: 'Khế Ước Quỷ Dữ', desc: '+150% Sát thương, HP tối đa = 1 (Hit-kill)', rarity: RARITY.SUPER_LEGENDARY, effect: { damageBuff: 1.5, maxHp: 1, curse: true }, icon: '😈' },
    { id: 77, name: 'Thời Gian Cát', desc: 'Mọi thứ chậm lại 20%, bao gồm cả tốc chạy của em', rarity: RARITY.SUPER_LEGENDARY, effect: { globalSlow: 0.2, curse: true }, icon: '⏳' },
    { id: 78, name: 'Giao Dịch Máu', desc: 'Lấy EXP bị trừ 1 Máu, nhưng lượng EXP nhận x3', rarity: RARITY.SUPER_LEGENDARY, effect: { expMulti: 3, expCost: 1, curse: true }, icon: '🩸' },
    { id: 79, name: 'Hội Chứng Tourette', desc: 'Không thể đứng im, sát thương x2', rarity: RARITY.SUPER_LEGENDARY, effect: { mustMove: true, damageBuff: 2, curse: true }, icon: '🚀' },
    { id: 80, name: 'Mắt Mù Tạm Thời', desc: 'Tầm nhìn bị thu hẹp bằng bóng tối, nhưng bù lại đánh luôn Chí mạng', rarity: RARITY.SUPER_LEGENDARY, effect: { visionRange: -0.8, autoCrit: true, curse: true }, icon: '😵' },
    { id: 81, name: 'Người Khổng Lồ', desc: 'Nhân vật to x2, máu x2, dễ bị trúng đòn hơn', rarity: RARITY.SUPER_LEGENDARY, effect: { scale: 2, maxHpMulti: 2, hitboxSize: 2, curse: true }, icon: '👹' },
    { id: 82, name: 'Dạng Tí Hon', desc: 'Bé xíu, chạy x2 tốc, máu tối đa giảm đi một nửa', rarity: RARITY.SUPER_LEGENDARY, effect: { scale: 0.5, speed: 1, maxHpMulti: 0.5, curse: true }, icon: '🤏' },
    { id: 83, name: 'Ký Sinh Trùng', desc: 'Quái chết thỉnh thoảng sinh ra nhện con cắn lại quái khác', rarity: RARITY.SUPER_LEGENDARY, effect: { parasiteSpawn: 0.15, curse: true }, icon: '🕷️' },
    { id: 84, name: 'Đạn Cặn Bã', desc: 'Đạn bay xa rớt xuống đất thành chông sắt', rarity: RARITY.SUPER_LEGENDARY, effect: { projectileDust: true, curse: true }, icon: '💨' },
    { id: 85, name: 'Nhiễm Xạ', desc: 'Xung quanh bạn liên tục nhận sát thương, bù lại giáp x5', rarity: RARITY.SUPER_LEGENDARY, effect: { selfDamage: 0.5, armor: 5, curse: true }, icon: '☢️' },
    { id: 86, name: 'Phế Vũ Khí', desc: 'Không thể bắn tự động, nhưng tốc độ hồi chiêu Q giảm 80%', rarity: RARITY.SUPER_LEGENDARY, effect: { noAutoAttack: true, abilitySpeedPenalty: 0.8, curse: true }, icon: '🚫' },
    { id: 87, name: 'Ví Rỗng', desc: 'Bắt đầu mất dần EXP theo thời gian, nhưng sát thương tỷ lệ thuận với EXP đang có', rarity: RARITY.SUPER_LEGENDARY, effect: { expDecay: 0.01, damageScaleWithExp: true, curse: true }, icon: '👝' },
    { id: 88, name: 'Nghiệp Báo (Karma)', desc: 'Không bắn quái, quái sẽ tự nhận sát thương bằng với máu của mình bị mất', rarity: RARITY.SUPER_LEGENDARY, effect: { noAutoAttack: true, karmaReflect: true, curse: true }, icon: '☮️' },
    { id: 89, name: 'Chuyển Hóa', desc: 'Lượng máu mất đi cộng dồn thành Tốc chạy', rarity: RARITY.SUPER_LEGENDARY, effect: { hpToSpeed: true, curse: true }, icon: '⚙️' },
    { id: 90, name: 'Hộp Pandora', desc: 'Nhận ngay 3 thẻ nâng cấp ngẫu nhiên, nhưng triệu hồi 5 quái Elite', rarity: RARITY.SUPER_LEGENDARY, effect: { pandoraRewards: 3, pandoraEnemies: 5, curse: true }, icon: '📦' },

    // === 6. NHÓM TƯƠNG TÁC BOSS & TỐI THƯỢNG (91-100) ===
    { id: 91, name: 'Sát Thủ Khổng Lồ', desc: 'Sát thương lên Boss và Elites x2', rarity: RARITY.LEGENDARY, effect: { bossKiller: 2 }, icon: '⚔️' },
    { id: 92, name: 'Hào Quang Né Tránh', desc: 'Khi ở gần Boss, tỷ lệ né tránh tăng 50%', rarity: RARITY.LEGENDARY, effect: { bossDodge: 0.5 }, icon: '✨' },
    { id: 93, name: 'Nạp Năng Lượng', desc: 'Đủ 100 EXP kích hoạt siêu Pháo Laze quét sạch màn hình', rarity: RARITY.LEGENDARY, effect: { superCharge: { expRequired: 100, damage: 50 } }, icon: '🔋' },
    { id: 94, name: 'Phản Lực Tường', desc: 'Chạm vào viền bản đồ sẽ được lướt đi một đoạn xa', rarity: RARITY.LEGENDARY, effect: { wallBounce: true }, icon: '🧱' },
    { id: 95, name: 'Dấu Ấn Thợ Săn', desc: 'Boss luôn bị hiện viền đỏ và nhận thêm 20% mọi nguồn sát thương', rarity: RARITY.LEGENDARY, effect: { huntersMark: 0.2 }, icon: '🎯' },
    { id: 96, name: 'Báo Thù Cuồng Nộ', desc: 'Bị mất máu, đòn đánh kế tiếp gây 500% sát thương', rarity: RARITY.LEGENDARY, effect: { vengeance: 5 }, icon: '💢' },
    { id: 97, name: 'Thời Không Chuyển Dịch', desc: 'Giết Boss được tặng thêm 1 Mạng (Hồi sinh)', rarity: RARITY.LEGENDARY, effect: { extraLife: true }, icon: '⏰' },
    { id: 98, name: 'Mưa Tinh Thạch', desc: 'Cứ có Boss xuất hiện là có bão thiên thạch hỗ trợ rớt theo', rarity: RARITY.LEGENDARY, effect: { meteorShower: true }, icon: '☄️' },
    { id: 99, name: 'Lăng Kính Cổ Đại', desc: 'Đặt 1 lăng kính trên map, đạn xuyên qua lăng kính tách thành 5 tia', rarity: RARITY.LEGENDARY, effect: { prism: { split: 5 } }, icon: '🔷' },
    { id: 100, name: 'Cảnh Giới Vô Ngã (Niết Bàn)', desc: 'Máu = 0, bất tử 3s. Hút đủ máu trong 3s sẽ không chết', rarity: RARITY.SUPER_LEGENDARY, effect: { nirvana: { duration: 3, lifeStealNeeded: true } }, icon: '🌸' }
];

class UpgradeSystem {
    constructor(game) {
        this.game = game;
        this.activeUpgrades = [];
        this.upgradeStats = {};
    }

    getRandomUpgrades(count = 3) {
        const available = UPGRADES.filter(u => !this.activeUpgrades.some(a => a.id === u.id));
        const shuffled = available.sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    applyUpgrade(upgrade) {
        if (!this.activeUpgrades.find(u => u.id === upgrade.id)) {
            this.activeUpgrades.push(upgrade);
            this.mergeStats(upgrade.effect);
            console.log(`✓ Nâng cấp: ${upgrade.name}`);
        }
    }

    mergeStats(effects) {
        for (let key in effects) {
            if (typeof effects[key] === 'number') {
                this.upgradeStats[key] = (this.upgradeStats[key] || 0) + effects[key];
            } else {
                this.upgradeStats[key] = effects[key];
            }
        }
    }

    getUpgradeCount() {
        return this.activeUpgrades.length;
    }

    getActiveUpgradesByName() {
        return this.activeUpgrades.map(u => u.name);
    }

    getUpgradesByRarity(rarity) {
        return this.activeUpgrades.filter(u => u.rarity === rarity);
    }

    getUpgradesSynergy() {
        const synergies = [];
        const ids = this.activeUpgrades.map(u => u.id);
        
        // Hỏa Công + Hỏa Vực = "Lửa Rực Rỡ"
        if (ids.includes(36) && (ids.includes(41) || ids.includes(42))) {
            synergies.push({ name: 'Lửa Rực Rỡ', bonus: '+50% sát thương lửa' });
        }
        
        // Băng Giá + Băng Vực = "Tuyết Phủ Lạnh Giá"
        if (ids.includes(37) && ids.includes(43)) {
            synergies.push({ name: 'Tuyết Phủ Lạnh Giá', bonus: 'Quái chậm thêm 30%' });
        }

        return synergies;
    }
}

// Export cho game chính
if (typeof window !== 'undefined') {
    window.UpgradeSystem = UpgradeSystem;
    window.UPGRADES = UPGRADES;
    window.RARITY = RARITY;
}
