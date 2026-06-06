// ===== HỆ THỐNG 100 NÂNG CẤP - SURVIVOR LITE ENHANCED =====
// Nâng cấp với visual effects, stat applications, và synergy systems hoàn chỉnh

const RARITY = {
    BASIC: { 
        name: 'Cơ bản', 
        color: '#8b7355', 
        bgColor: 'rgba(139, 115, 85, 0.3)', 
        borderColor: '#8b7355',
        glowColor: 'rgba(139, 115, 85, 0.5)'
    },
    NORMAL: { 
        name: 'Bình thường', 
        color: '#22c55e', 
        bgColor: 'rgba(34, 197, 94, 0.3)', 
        borderColor: '#22c55e',
        glowColor: 'rgba(34, 197, 94, 0.5)'
    },
    RARE: { 
        name: 'Hiếm', 
        color: '#3b82f6', 
        bgColor: 'rgba(59, 130, 246, 0.3)', 
        borderColor: '#3b82f6',
        glowColor: 'rgba(59, 130, 246, 0.5)'
    },
    SUPER_RARE: { 
        name: 'Siêu hiếm', 
        color: '#a855f7', 
        bgColor: 'rgba(168, 85, 247, 0.3)', 
        borderColor: '#a855f7',
        glowColor: 'rgba(168, 85, 247, 0.5)'
    },
    LEGENDARY: { 
        name: 'Huyền thoại', 
        color: '#f59e0b', 
        bgColor: 'rgba(245, 158, 11, 0.3)', 
        borderColor: '#f59e0b',
        glowColor: 'rgba(245, 158, 11, 0.7)'
    },
    SUPER_LEGENDARY: { 
        name: 'Siêu huyền thoại', 
        color: '#ef4444', 
        bgColor: 'rgba(239, 68, 68, 0.3)', 
        borderColor: '#ef4444',
        glowColor: 'rgba(239, 68, 68, 0.7)'
    }
};

// ========== ĐẦY ĐỦ 100 NÂNG CẤP VỚI STAT MODIFICATIONS ==========
const UPGRADES = [
    // === 1. NHÓM SINH TỒN & NỘI TẠI CƠ BẢN (1-15) ===
    { 
        id: 1, name: 'Trái Tim Sắt', desc: '+20 Máu Tối Đa', 
        rarity: RARITY.BASIC, icon: '❤️',
        stats: { maxHp: 20 }
    },
    { 
        id: 2, name: 'Da Thuộc', desc: 'Giảm 5% sát thương nhận vào', 
        rarity: RARITY.BASIC, icon: '🛡️',
        stats: { damageReduction: 0.05 }
    },
    { 
        id: 3, name: 'Huyết Vị', desc: 'Hồi 1 HP mỗi 5 giây', 
        rarity: RARITY.BASIC, icon: '🩸',
        stats: { regenHp: 1, regenInterval: 5 }
    },
    { 
        id: 4, name: 'Giày Gió', desc: '+10% Tốc chạy', 
        rarity: RARITY.BASIC, icon: '👟',
        stats: { speedBoost: 0.1 }
    },
    { 
        id: 5, name: 'Đai Lực Sĩ', desc: '+15% Lực đẩy lùi quái', 
        rarity: RARITY.BASIC, icon: '💪',
        stats: { knockbackBoost: 0.15 }
    },
    { 
        id: 6, name: 'Mắt Cú', desc: 'Camera zoom out, nhìn được xa hơn 10%', 
        rarity: RARITY.BASIC, icon: '🦉',
        stats: { visionRange: 0.1 }
    },
    { 
        id: 7, name: 'Nam Châm Hút', desc: '+25% Phạm vi nhặt EXP', 
        rarity: RARITY.BASIC, icon: '🧲',
        stats: { expRange: 0.25 }
    },
    { 
        id: 8, name: 'Năng Lượng Trẻ', desc: 'Giảm 10% thời gian hồi chiêu (Q)', 
        rarity: RARITY.BASIC, icon: '⚡',
        stats: { abilitySpeedBoost: 0.1 }
    },
    { 
        id: 9, name: 'Giáp Gai', desc: 'Phản lại 10% sát thương khi bị quái chạm', 
        rarity: RARITY.BASIC, icon: '🔱',
        stats: { thornsReflect: 0.1 }
    },
    { 
        id: 10, name: 'Ý Chí Sinh Tồn', desc: 'Khi máu dưới 20%, tăng 50% tốc chạy', 
        rarity: RARITY.NORMAL, icon: '🔥',
        stats: { survivalSpeed: 0.5, survivalThreshold: 0.2 }
    },
    { 
        id: 11, name: 'Ảo Ảnh', desc: '5% tỷ lệ né tránh hoàn toàn đòn đánh', 
        rarity: RARITY.NORMAL, icon: '👻',
        stats: { dodgeChance: 0.05 }
    },
    { 
        id: 12, name: 'Tham Lam', desc: 'Tăng 10% lượng EXP nhận được từ ngọc', 
        rarity: RARITY.NORMAL, icon: '💎',
        stats: { expMultiplier: 0.1 }
    },
    { 
        id: 13, name: 'Bền Bỉ', desc: 'Kéo dài thời gian tác dụng của kỹ năng Q', 
        rarity: RARITY.NORMAL, icon: '⏱️',
        stats: { abilityDuration: 0.5 }
    },
    { 
        id: 14, name: 'Sinh Lực Khổng Lồ', desc: 'Máu x1.5, nhưng tốc chạy giảm 10%', 
        rarity: RARITY.NORMAL, icon: '🐘',
        stats: { maxHp: 0, hpMultiplier: 1.5, speedBoost: -0.1 }
    },
    { 
        id: 15, name: 'Hơi Thở Sâu', desc: 'Kháng các hiệu ứng làm chậm từ Boss', 
        rarity: RARITY.RARE, icon: '🌬️',
        stats: { slowImmunity: true }
    },

    // === 2. NHÓM CƯỜNG HÓA SÚNG/KIẾM CHÍNH (16-35) ===
    { 
        id: 16, name: 'Sắc Bén', desc: '+15% Sát thương đòn đánh', 
        rarity: RARITY.NORMAL, icon: '🔪',
        stats: { damageBoost: 0.15 }
    },
    { 
        id: 17, name: 'Cuồng Nộ', desc: '+10% Tốc độ bắn/chém', 
        rarity: RARITY.NORMAL, icon: '😤',
        stats: { fireRateBoost: 0.1 }
    },
    { 
        id: 18, name: 'Xuyên Thấu I', desc: 'Đạn/Kiếm xuyên qua 1 mục tiêu', 
        rarity: RARITY.RARE, icon: '💥',
        stats: { pierceCount: 1 }
    },
    { 
        id: 19, name: 'Xuyên Thấu II', desc: 'Xuyên mục tiêu không bị giảm sát thương', 
        rarity: RARITY.RARE, icon: '🎯',
        stats: { pierceCount: 2, pierceNoDmgLoss: true }
    },
    { 
        id: 20, name: 'Đa Mục Tiêu I', desc: 'Bắn/Chém thêm 1 tia', 
        rarity: RARITY.RARE, icon: '🌟',
        stats: { projectileCount: 1 }
    },
    { 
        id: 21, name: 'Mắt Lưng', desc: 'Bắn thêm 1 viên đạn về phía sau lưng', 
        rarity: RARITY.RARE, icon: '👀',
        stats: { backshots: 1 }
    },
    { 
        id: 22, name: 'Đạn Nảy', desc: 'Đạn bật nảy vào tường hoặc quái lân cận', 
        rarity: RARITY.RARE, icon: '🪀',
        stats: { ricochet: true }
    },
    { 
        id: 23, name: 'Đạn Khổng Lồ', desc: 'Kích thước đạn to gấp đôi', 
        rarity: RARITY.RARE, icon: '⚪',
        stats: { projectileSize: 2 }
    },
    { 
        id: 24, name: 'Bạo Kích I', desc: '+10% Tỷ lệ chí mạng', 
        rarity: RARITY.RARE, icon: '⚔️',
        stats: { critChance: 0.1 }
    },
    { 
        id: 25, name: 'Bạo Kích II', desc: 'Sát thương chí mạng tăng từ 2x lên 3x', 
        rarity: RARITY.SUPER_RARE, icon: '💫',
        stats: { critDamage: 3 }
    },
    { 
        id: 26, name: 'Trọng Lực', desc: 'Bắn trúng đẩy quái lùi xa hơn', 
        rarity: RARITY.RARE, icon: '🌌',
        stats: { knockbackBoost: 0.3 }
    },
    { 
        id: 27, name: 'Sát Thủ', desc: 'Tăng 30% sát thương lên quái dưới 30% máu', 
        rarity: RARITY.RARE, icon: '🗡️',
        stats: { executionDamage: 0.3, executionThreshold: 0.3 }
    },
    { 
        id: 28, name: 'Đạn Theo Dõi', desc: 'Đạn bay bẻ cong nhẹ về phía quái gần nhất', 
        rarity: RARITY.SUPER_RARE, icon: '🎪',
        stats: { homing: true }
    },
    { 
        id: 29, name: 'Cú Đấm Thép', desc: 'Phát bắn thứ 3 luôn là chí mạng', 
        rarity: RARITY.SUPER_RARE, icon: '🥊',
        stats: { everyThirdShotCrit: true }
    },
    { 
        id: 30, name: 'Súng Cặp', desc: 'Bắn 2 viên song song thay vì chùm tia', 
        rarity: RARITY.SUPER_RARE, icon: '🔫',
        stats: { dualShot: true, projectileCount: 1 }
    },
    { 
        id: 31, name: 'Đạn Phân Mảnh', desc: 'Trúng địch vỡ ra 3 mảnh nhỏ xung quanh', 
        rarity: RARITY.SUPER_RARE, icon: '💣',
        stats: { shatterCount: 3, shatterDamage: 0.5 }
    },
    { 
        id: 32, name: 'Kiếm Khí', desc: 'Vũ khí cận chiến bắn ra sóng âm đi xuyên thấu', 
        rarity: RARITY.SUPER_RARE, icon: '🌊',
        stats: { swordBeam: true, pierceCount: 1 }
    },
    { 
        id: 33, name: 'Tốc Chiến', desc: 'Tốc độ bay của đạn nhanh hơn 50%', 
        rarity: RARITY.SUPER_RARE, icon: '💨',
        stats: { projectileSpeed: 1.5 }
    },
    { 
        id: 34, name: 'Đạn Chì', desc: 'Đạn bay chậm rùa bò nhưng sát thương x3', 
        rarity: RARITY.SUPER_RARE, icon: '🪨',
        stats: { projectileSpeed: 0.3, damageMultiplier: 3 }
    },
    { 
        id: 35, name: 'Liên Hoàn', desc: '10% tỷ lệ đòn đánh lặp lại lập tức', 
        rarity: RARITY.LEGENDARY, icon: '🔁',
        stats: { doubleShot: 0.1 }
    },

    // === 3. NHÓM NGUYÊN TỐ & HIỆU ỨNG TRÚNG ĐỈA (36-55) ===
    { 
        id: 36, name: 'Hỏa Công', desc: '20% tỷ lệ đốt cháy quái, rút máu trong 3s', 
        rarity: RARITY.NORMAL, icon: '🔥',
        stats: { burnChance: 0.2, burnDamage: 1, burnDuration: 3 }
    },
    { 
        id: 37, name: 'Băng Giá', desc: 'Đạn làm chậm quái 20% trong 2s', 
        rarity: RARITY.NORMAL, icon: '❄️',
        stats: { chillChance: 1, chillSlow: 0.2, chillDuration: 2 }
    },
    { 
        id: 38, name: 'Dây Chuyền Sét', desc: 'Đạn trúng địch giật sét sang 1 quái bên cạnh', 
        rarity: RARITY.RARE, icon: '⚡',
        stats: { chainCount: 1 }
    },
    { 
        id: 39, name: 'Độc Tố', desc: 'Đánh trúng tạo một bãi độc nhỏ dưới chân quái', 
        rarity: RARITY.RARE, icon: '☠️',
        stats: { poisonDamage: 0.5, poisonDuration: 5 }
    },
    { 
        id: 40, name: 'Gió Lốc', desc: 'Đòn đánh có tỷ lệ hất tung/đẩy văng quái ra xa', 
        rarity: RARITY.RARE, icon: '🌪️',
        stats: { knockupChance: 0.15 }
    },
    { 
        id: 41, name: 'Hỏa Vực I', desc: 'Tạo vòng lửa nhỏ cháy quanh người', 
        rarity: RARITY.RARE, icon: '🔆',
        stats: { auraActive: true, auraType: 'fire', auraRadius: 80, auraDamage: 1 }
    },
    { 
        id: 42, name: 'Hỏa Vực II', desc: 'Tăng kích thước vòng lửa lên gấp đôi', 
        rarity: RARITY.RARE, icon: '🌅',
        stats: { auraActive: true, auraType: 'fire', auraRadius: 160, auraDamage: 2 }
    },
    { 
        id: 43, name: 'Băng Vực', desc: 'Vòng hào quang làm chậm tất cả quái tiến lại gần', 
        rarity: RARITY.RARE, icon: '❄️',
        stats: { auraActive: true, auraType: 'slow', auraRadius: 150, auraSlow: 0.3 }
    },
    { 
        id: 44, name: 'Lôi Trận', desc: 'Cứ 5s giật sét ngẫu nhiên 3 con quái', 
        rarity: RARITY.SUPER_RARE, icon: '⚡',
        stats: { lightningStrike: true, lightningTargets: 3, lightningInterval: 5, lightningDamage: 5 }
    },
    { 
        id: 45, name: 'Ánh Sáng Thánh', desc: 'Cột sáng chói lóa từ trên trời rơi xuống ngẫu nhiên', 
        rarity: RARITY.SUPER_RARE, icon: '✨',
        stats: { holyLight: true, holyDamage: 8, holyDuration: 4 }
    },
    { 
        id: 46, name: 'Sương Mù', desc: 'Đạn bay để lại vệt sương mù gây sát thương theo thời gian', 
        rarity: RARITY.SUPER_RARE, icon: '🌫️',
        stats: { mistTrail: true, mistDamage: 1, mistDuration: 4 }
    },
    { 
        id: 47, name: 'Tinh Đấu', desc: 'Mỗi 10s triệu hồi thiên thạch đập xuống đất', 
        rarity: RARITY.SUPER_RARE, icon: '☄️',
        stats: { meteorStrike: true, meteorInterval: 10, meteorDamage: 10, meteorCount: 5 }
    },
    { 
        id: 48, name: 'Khiên Phản Hệ', desc: 'Lớp khiên chặn 1 đòn, khi vỡ gây nổ sát thương', 
        rarity: RARITY.SUPER_RARE, icon: '🛡️',
        stats: { shieldActive: true, shieldDamage: 5 }
    },
    { 
        id: 49, name: 'Đất Rung', desc: 'Dùng kỹ năng Q gây sóng xung kích toàn bản đồ', 
        rarity: RARITY.SUPER_RARE, icon: '📍',
        stats: { earthquakeAbility: true, earthquakeDamage: 15 }
    },
    { 
        id: 50, name: 'Hút Thủy', desc: 'Quả cầu nước trôi chậm, hút quái vào tâm', 
        rarity: RARITY.SUPER_RARE, icon: '💧',
        stats: { waterPull: true, waterForce: 2, waterRadius: 150 }
    },
    { 
        id: 51, name: 'Hút Hồn', desc: '5% tỷ lệ hồi 1 HP khi giết quái', 
        rarity: RARITY.RARE, icon: '🦇',
        stats: { lifeSteal: 0.05 }
    },
    { 
        id: 52, name: 'Ma Trảo', desc: 'Cánh tay bóng tối tự động cào quái ở gần nhất', 
        rarity: RARITY.RARE, icon: '👁️',
        stats: { shadowArm: true, shadowDamage: 3, shadowRange: 120 }
    },
    { 
        id: 53, name: 'Lưỡi Hái Kẻ Tử Thần', desc: 'Quét một vòng tròn siêu rộng mỗi 4s', 
        rarity: RARITY.LEGENDARY, icon: '💀',
        stats: { deathSweep: true, deathRadius: 400, deathDamage: 20, deathInterval: 4 }
    },
    { 
        id: 54, name: 'Hỗn Độn', desc: 'Đạn đổi màu ngẫu nhiên, gây hiệu ứng nguyên tố ngẫu nhiên', 
        rarity: RARITY.LEGENDARY, icon: '🌈',
        stats: { chaosEffect: true }
    },
    { 
        id: 55, name: 'Tĩnh Tại', desc: 'Đứng im 2 giây sẽ được buff x2 sát thương', 
        rarity: RARITY.RARE, icon: '🧘',
        stats: { stillnessMode: true, stillnessDamage: 2, stillnessDuration: 2 }
    },

    // === 4. NHÓM TRỢ THỦ & VŨ KHÍ PHỤ (ORBITALS) (56-75) ===
    { 
        id: 56, name: 'Kiếm Vệ Tinh I', desc: '1 thanh kiếm xoay quanh người', 
        rarity: RARITY.RARE, icon: '⚔️',
        stats: { orbital: 'sword', orbitalCount: 1, orbitalDamage: 2 }
    },
    { 
        id: 57, name: 'Kiếm Vệ Tinh II', desc: 'Tăng tốc độ quay và sát thương của kiếm', 
        rarity: RARITY.RARE, icon: '🗡️',
        stats: { orbital: 'sword', orbitalCount: 2, orbitalDamage: 4 }
    },
    { 
        id: 58, name: 'Rìu Parabol', desc: 'Ném rìu hất lên cao và rớt xuống', 
        rarity: RARITY.RARE, icon: '🪓',
        stats: { orbital: 'axe', orbitalCount: 1, orbitalDamage: 5 }
    },
    { 
        id: 59, name: 'Phi Tiêu Nảy', desc: 'Phóng phi tiêu tự nảy giữa các quái', 
        rarity: RARITY.RARE, icon: '🎯',
        stats: { orbital: 'dart', orbitalCount: 3, orbitalDamage: 2 }
    },
    { 
        id: 60, name: 'Bom Hẹn Giờ', desc: 'Thả mìn sau lưng khi đang di chuyển', 
        rarity: RARITY.RARE, icon: '💣',
        stats: { orbital: 'bomb', orbitalCount: 1, orbitalDamage: 10 }
    },
    { 
        id: 61, name: 'Drone Laze', desc: 'Triệu hồi Drone tự động bắn tia Laze', 
        rarity: RARITY.SUPER_RARE, icon: '🤖',
        stats: { orbital: 'drone', orbitalCount: 1, orbitalDamage: 3 }
    },
    { 
        id: 62, name: 'Vệ Tinh Điện', desc: 'Các vệ tinh xoay quanh giật sét vào nhau', 
        rarity: RARITY.SUPER_RARE, icon: '⚡',
        stats: { orbital: 'lightning', orbitalCount: 3, orbitalDamage: 2 }
    },
    { 
        id: 63, name: 'Sách Phép Phù Thủy', desc: 'Quyển sách bay lơ lửng xả đạn xung quanh', 
        rarity: RARITY.SUPER_RARE, icon: '📖',
        stats: { orbital: 'spellbook', orbitalCount: 1, orbitalDamage: 3 }
    },
    { 
        id: 64, name: 'Bumerang', desc: 'Ném ra xa rồi quay về tay, x2 lượt sát thương', 
        rarity: RARITY.SUPER_RARE, icon: '🪃',
        stats: { orbital: 'boomerang', orbitalCount: 1, orbitalDamage: 4 }
    },
    { 
        id: 65, name: 'Cưa Máy Lơ Lửng', desc: 'Lưỡi cưa bay nhưng gây sát thương liên tục', 
        rarity: RARITY.SUPER_RARE, icon: '🪚',
        stats: { orbital: 'saw', orbitalCount: 1, orbitalDamage: 5 }
    },
    { 
        id: 66, name: 'Chông Sắt', desc: 'Cứ đi 10 bước rớt 1 cái bẫy chông sắt', 
        rarity: RARITY.RARE, icon: '🔱',
        stats: { orbital: 'spike', orbitalCount: 1, orbitalDamage: 3 }
    },
    { 
        id: 67, name: 'Dơi Gác Đêm', desc: 'Con dơi bay cắn quái rồi tha EXP về', 
        rarity: RARITY.SUPER_RARE, icon: '🦇',
        stats: { orbital: 'bat', orbitalCount: 1, orbitalDamage: 2 }
    },
    { 
        id: 68, name: 'Tinh Linh Lửa', desc: 'Cầu lửa nhỏ bay ziczac quanh bản đồ', 
        rarity: RARITY.SUPER_RARE, icon: '🔥',
        stats: { orbital: 'fireball', orbitalCount: 5, orbitalDamage: 2 }
    },
    { 
        id: 69, name: 'Búa Tạ', desc: 'Chiếc búa đập xuống phía trước mặt mỗi 5s', 
        rarity: RARITY.SUPER_RARE, icon: '🔨',
        stats: { orbital: 'hammer', orbitalCount: 1, orbitalDamage: 15 }
    },
    { 
        id: 70, name: 'Phun Axit', desc: 'Ống phun xả chất lỏng hình quạt', 
        rarity: RARITY.SUPER_RARE, icon: '🟨',
        stats: { orbital: 'acid', orbitalCount: 1, orbitalDamage: 4 }
    },
    { 
        id: 71, name: 'Súng Cối', desc: 'Bắn đạn vồng lên trời và rớt trúng quái', 
        rarity: RARITY.LEGENDARY, icon: '🎪',
        stats: { orbital: 'mortar', orbitalCount: 1, orbitalDamage: 8 }
    },
    { 
        id: 72, name: 'Đĩa Bay Hút Máu', desc: 'Đĩa bay chiếu đèn xuống quái, hút máu', 
        rarity: RARITY.LEGENDARY, icon: '📀',
        stats: { orbital: 'disc', orbitalCount: 1, orbitalDamage: 5, lifeSteal: 0.3 }
    },
    { 
        id: 73, name: 'Âm Thanh Ma Quái', desc: 'Phát sóng âm làm choáng quái 1s', 
        rarity: RARITY.LEGENDARY, icon: '🔊',
        stats: { orbital: 'sound', orbitalCount: 1, soundStun: 1 }
    },
    { 
        id: 74, name: 'Mũi Tên Tự Vận', desc: 'Mũi tên tự bay tìm mục tiêu', 
        rarity: RARITY.LEGENDARY, icon: '🏹',
        stats: { orbital: 'arrow', orbitalCount: 5, orbitalDamage: 3 }
    },
    { 
        id: 75, name: 'Quả Lắc Cảm Tử', desc: 'Quả cầu gai bám theo người, nổ khi tụ tập đông', 
        rarity: RARITY.LEGENDARY, icon: '💥',
        stats: { orbital: 'explosive', orbitalCount: 1, orbitalDamage: 20 }
    },

    // === 5. NHÓM ĐỘT BIẾN & LỜI NGUYỀN (76-90) ===
    { 
        id: 76, name: 'Khế Ước Quỷ Dữ', desc: '+150% Sát thương, HP tối đa = 1', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '😈',
        stats: { damageBoost: 1.5, maxHpMultiplier: 0.05, curse: true }
    },
    { 
        id: 77, name: 'Thời Gian Cát', desc: 'Mọi thứ chậm lại 20%, bao gồm tốc chạy', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '⏳',
        stats: { globalSlow: 0.2, speedBoost: -0.2, curse: true }
    },
    { 
        id: 78, name: 'Giao Dịch Máu', desc: 'Lấy EXP bị trừ 1 Máu, nhưng EXP x3', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🩸',
        stats: { expMultiplier: 2, expCost: 1, curse: true }
    },
    { 
        id: 79, name: 'Hội Chứng Tourette', desc: 'Không thể đứng im, sát thương x2', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🚀',
        stats: { mustMove: true, damageBoost: 1, curse: true }
    },
    { 
        id: 80, name: 'Mắt Mù Tạm Thời', desc: 'Tầm nhìn thu hẹp, nhưng đánh luôn Chí mạng', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '😵',
        stats: { visionRange: -0.8, autoCrit: true, curse: true }
    },
    { 
        id: 81, name: 'Người Khổng Lồ', desc: 'Nhân vật to x2, máu x2, dễ bị trúng hơn', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '👹',
        stats: { scale: 2, hpMultiplier: 2, hitboxSize: 2, curse: true }
    },
    { 
        id: 82, name: 'Dạng Tí Hon', desc: 'Bé xíu, chạy x2, máu giảm đi nửa', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🤏',
        stats: { scale: 0.5, speedBoost: 1, hpMultiplier: 0.5, curse: true }
    },
    { 
        id: 83, name: 'Ký Sinh Trùng', desc: 'Quái chết sinh ra nhện con cắn quái khác', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🕷️',
        stats: { parasiteSpawn: 0.15, curse: true }
    },
    { 
        id: 84, name: 'Đạn Cặn Bã', desc: 'Đạn rớt xuống đất thành chông sắt', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '💨',
        stats: { projectileDust: true, curse: true }
    },
    { 
        id: 85, name: 'Nhiễm Xạ', desc: 'Liên tục nhận sát thương, bù lại giáp x5', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '☢️',
        stats: { selfDamage: 0.5, armor: 5, curse: true }
    },
    { 
        id: 86, name: 'Phế Vũ Khí', desc: 'Không thể bắn tự động, Q giảm 80%', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🚫',
        stats: { noAutoAttack: true, abilitySpeedBoost: -0.8, curse: true }
    },
    { 
        id: 87, name: 'Ví Rỗng', desc: 'Mất dần EXP, nhưng sát thương tỷ lệ với EXP', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '👝',
        stats: { expDecay: 0.01, damageScaleWithExp: true, curse: true }
    },
    { 
        id: 88, name: 'Nghiệp Báo (Karma)', desc: 'Không bắn quái, quái tự nhận sát thương', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '☮️',
        stats: { noAutoAttack: true, karmaReflect: true, curse: true }
    },
    { 
        id: 89, name: 'Chuyển Hóa', desc: 'Máu mất cộng dồn thành Tốc chạy', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '⚙️',
        stats: { hpToSpeed: true, curse: true }
    },
    { 
        id: 90, name: 'Hộp Pandora', desc: 'Nhận 3 nâng cấp ngẫu nhiên, 5 quái Elite', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '📦',
        stats: { pandoraRewards: 3, pandoraEnemies: 5, curse: true }
    },

    // === 6. NHÓM TƯƠNG TÁC BOSS & TỐI THƯỢNG (91-100) ===
    { 
        id: 91, name: 'Sát Thủ Khổng Lồ', desc: 'Sát thương lên Boss và Elites x2', 
        rarity: RARITY.LEGENDARY, icon: '⚔️',
        stats: { bossKiller: 2 }
    },
    { 
        id: 92, name: 'Hào Quang Né Tránh', desc: 'Khi ở gần Boss, tỷ lệ né tránh 50%', 
        rarity: RARITY.LEGENDARY, icon: '✨',
        stats: { bossDodge: 0.5 }
    },
    { 
        id: 93, name: 'Nạp Năng Lượng', desc: 'Đủ 100 EXP kích hoạt Pháo Laze siêu mạnh', 
        rarity: RARITY.LEGENDARY, icon: '🔋',
        stats: { superCharge: true, superChargeExp: 100, superChargeDamage: 50 }
    },
    { 
        id: 94, name: 'Phản Lực Tường', desc: 'Chạm viền bản đồ được lướt đi xa', 
        rarity: RARITY.LEGENDARY, icon: '🧱',
        stats: { wallBounce: true }
    },
    { 
        id: 95, name: 'Dấu Ấn Thợ Săn', desc: 'Boss nhận thêm 20% mọi nguồn sát thương', 
        rarity: RARITY.LEGENDARY, icon: '🎯',
        stats: { huntersMark: 0.2 }
    },
    { 
        id: 96, name: 'Báo Thù Cuồng Nộ', desc: 'Bị mất máu, đòn đánh kế tiếp 500% sát thương', 
        rarity: RARITY.LEGENDARY, icon: '💢',
        stats: { vengeance: 5 }
    },
    { 
        id: 97, name: 'Thời Không Chuyển Dịch', desc: 'Giết Boss được thêm 1 Mạng', 
        rarity: RARITY.LEGENDARY, icon: '⏰',
        stats: { extraLife: true }
    },
    { 
        id: 98, name: 'Mưa Tinh Thạch', desc: 'Boss xuất hiện là có bão thiên thạch hỗ trợ', 
        rarity: RARITY.LEGENDARY, icon: '☄️',
        stats: { meteorShower: true }
    },
    { 
        id: 99, name: 'Lăng Kính Cổ Đại', desc: 'Đạn xuyên lăng kính tách thành 5 tia', 
        rarity: RARITY.LEGENDARY, icon: '🔷',
        stats: { prism: 5 }
    },
    { 
        id: 100, name: 'Cảnh Giới Vô Ngã', desc: 'Máu = 0, bất tử 3s. Hút đủ máu sẽ không chết', 
        rarity: RARITY.SUPER_LEGENDARY, icon: '🌸',
        stats: { nirvana: true, nirvanaTime: 3 }
    }
];

// ========== HỆ THỐNG NÂY GẶNG CẤP ==========
class UpgradeSystem {
    constructor(game) {
        this.game = game;
        this.activeUpgrades = [];
        this.upgradeStats = {};
    }

    getRandomUpgrades(count = 3) {
        const available = UPGRADES.filter(u => 
            !this.activeUpgrades.some(a => a.id === u.id)
        );
        const shuffled = available.sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    applyUpgrade(upgrade) {
        if (!this.activeUpgrades.find(u => u.id === upgrade.id)) {
            this.activeUpgrades.push(upgrade);
            this.mergeStats(upgrade.stats || {});
            return true;
        }
        return false;
    }

    mergeStats(stats) {
        for (let key in stats) {
            const value = stats[key];
            if (typeof value === 'number') {
                this.upgradeStats[key] = (this.upgradeStats[key] || 0) + value;
            } else if (typeof value === 'boolean') {
                this.upgradeStats[key] = value;
            } else {
                this.upgradeStats[key] = value;
            }
        }
    }

    getStat(key, defaultValue = 0) {
        return this.upgradeStats[key] ?? defaultValue;
    }

    hasUpgrade(upgradeId) {
        return this.activeUpgrades.some(u => u.id === upgradeId);
    }

    getActiveUpgradeCount() {
        return this.activeUpgrades.length;
    }

    getActiveUpgradeNames() {
        return this.activeUpgrades.map(u => u.name);
    }

    getUpgradesSynergy() {
        const synergies = [];
        const ids = this.activeUpgrades.map(u => u.id);

        // Hỏa Công + Hỏa Vực = "Lửa Rực Rỡ" - Tăng 50% sát thương lửa
        if (ids.includes(36) && (ids.includes(41) || ids.includes(42))) {
            synergies.push({ 
                name: '🔥 Lửa Rực Rỡ', 
                bonus: '+50% sát thương lửa',
                value: 0.5 
            });
        }

        // Băng Giá + Băng Vực = "Tuyết Phủ Lạnh Giá" - Quái chậm thêm 30%
        if (ids.includes(37) && ids.includes(43)) {
            synergies.push({ 
                name: '❄️ Tuyết Phủ Lạnh Giá', 
                bonus: 'Quái chậm thêm 30%',
                value: 0.3 
            });
        }

        // Dây Chuyền Sét + Lôi Trận = "Chuỗi Lôi Thần" - Sét xuyên 1 thêm quái
        if (ids.includes(38) && ids.includes(44)) {
            synergies.push({ 
                name: '⚡ Chuỗi Lôi Thần', 
                bonus: '+1 quái xuyên qua',
                value: 1 
            });
        }

        // Kiếm Vệ Tinh I/II + Kiếm Khí = "Kiếm Của Các Vị Thần" - Kiếm vệ tinh bắn kiếm khí
        if ((ids.includes(56) || ids.includes(57)) && ids.includes(32)) {
            synergies.push({ 
                name: '⚔️ Kiếm Của Các Vị Thần', 
                bonus: 'Kiếm vệ tinh bắn kiếm khí',
                value: 1 
            });
        }

        // Bạo Kích I + Bạo Kích II = "Chí Mạng Tối Thượng" - Chí mạng lên 4x
        if (ids.includes(24) && ids.includes(25)) {
            synergies.push({ 
                name: '💫 Chí Mạng Tối Thượng', 
                bonus: 'Chí mạng lên 4x',
                value: 4 
            });
        }

        // Sát Thủ + Báo Thù Cuồng Nộ = "Thợ Săn Báo Thù" - Sát thương lên quái yếu x2 khi bị mất máu
        if (ids.includes(27) && ids.includes(96)) {
            synergies.push({ 
                name: '🎯 Thợ Săn Báo Thù', 
                bonus: 'Sát thương lên quái yếu x2 khi bị mất máu',
                value: 2 
            });
        }

        // Hút Hồn + Bom Hẹn Giờ = "Ma Pháp Hút" - Bom hút máu 30%
        if (ids.includes(51) && ids.includes(60)) {
            synergies.push({ 
                name: '👻 Ma Pháp Hút', 
                bonus: 'Bom hút máu 30%',
                value: 0.3 
            });
        }

        // Mắt Cú + Nam Châm Hút = "Tầm Nhìn Toàn Năng" - EXP range +50%
        if (ids.includes(6) && ids.includes(7)) {
            synergies.push({ 
                name: '🦉 Tầm Nhìn Toàn Năng', 
                bonus: '+50% phạm vi nhặt EXP',
                value: 0.5 
            });
        }

        return synergies;
    }
}

// Export
if (typeof window !== 'undefined') {
    window.UpgradeSystem = UpgradeSystem;
    window.UPGRADES = UPGRADES;
    window.RARITY = RARITY;
}
