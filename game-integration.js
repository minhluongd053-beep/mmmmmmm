// ===== GAME INTEGRATION - KẾT NỐI UPGRADE SYSTEM VỚI GAME =====
// File này sẽ được include vào Index.html để kích hoạt hệ thống nâng cấp

const GameUpgradeIntegration = {
    gameInstance: null,
    upgradeSystem: null,
    
    init(game) {
        this.gameInstance = game;
        this.upgradeSystem = new UpgradeSystem(game);
        this.setupKeyboardShortcuts();
        console.log('✓ Upgrade System Initialized');
    },

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (!this.gameInstance || this.gameInstance.isGameOver) return;

            const shortcuts = {
                'O': () => this.grantRandomUpgradeByRarity(RARITY.SUPER_LEGENDARY),
                'I': () => this.grantRandomUpgradeByRarity(RARITY.LEGENDARY),
                'U': () => this.grantRandomUpgradeByRarity(RARITY.SUPER_RARE),
                'Y': () => this.grantRandomUpgradeByRarity(RARITY.RARE),
                'T': () => this.grantRandomUpgradeByRarity(RARITY.NORMAL),
                'L': () => this.spawnBoss()
            };

            if (shortcuts[e.key.toUpperCase()]) {
                e.preventDefault();
                shortcuts[e.key.toUpperCase()]();
            }
        });
    },

    grantRandomUpgradeByRarity(rarity) {
        const available = UPGRADES.filter(u => 
            u.rarity === rarity && 
            !this.upgradeSystem.activeUpgrades.some(a => a.id === u.id)
        );

        if (available.length === 0) {
            console.warn('❌ Không còn nâng cấp nào của loại này');
            return;
        }

        const upgrade = available[Math.floor(Math.random() * available.length)];
        this.grantUpgrade(upgrade);
    },

    grantUpgrade(upgrade) {
        this.upgradeSystem.applyUpgrade(upgrade);
        this.applyUpgradeEffectsToGame(upgrade);
        
        // Visual feedback
        this.showUpgradeNotification(upgrade);
    },

    applyUpgradeEffectsToGame(upgrade) {
        const e = upgrade.effect;
        
        if (!this.gameInstance.player) return;

        // Health upgrades
        if (e.maxHp) this.gameInstance.player.maxHp += e.maxHp;
        if (e.hpMulti) this.gameInstance.player.maxHp *= e.hpMulti;

        // Speed/Movement
        if (e.speed) this.gameInstance.player.speed *= (1 + e.speed);
        if (e.survivalSpeed) this.gameInstance.upgrades.survivalSpeed = e.survivalSpeed;

        // Damage
        if (e.damage) this.gameInstance.player.damage *= (1 + e.damage);
        if (e.damageBuff) this.gameInstance.player.damage *= (1 + e.damageBuff);
        if (e.damageMulti) this.gameInstance.player.damage *= e.damageMulti;

        // Fire rate
        if (e.fireRate) this.gameInstance.player.fireRate *= (1 + e.fireRate);

        // Special abilities
        if (e.lifeSteal) this.gameInstance.upgrades.lifeSteal = e.lifeSteal;
        if (e.dodge) this.gameInstance.upgrades.dodge = e.dodge;
        if (e.critChance) this.gameInstance.upgrades.critChance = (this.gameInstance.upgrades.critChance || 0) + e.critChance;
        if (e.critDamage) this.gameInstance.upgrades.critDamage = e.critDamage;

        // Boss-specific
        if (e.bossKiller) this.gameInstance.upgrades.bossKiller = e.bossKiller;
        if (e.bossDodge) this.gameInstance.upgrades.bossDodge = e.bossDodge;

        // Cursed items
        if (e.curse) this.gameInstance.upgrades.cursed = true;
        if (e.noAutoAttack) this.gameInstance.upgrades.noAutoAttack = true;

        console.log(`🎯 Applied: ${upgrade.name}`);
    },

    showUpgradeNotification(upgrade) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${upgrade.rarity.bgColor};
            border: 3px solid ${upgrade.rarity.color};
            color: ${upgrade.rarity.color};
            padding: 20px 40px;
            border-radius: 15px;
            font-size: 1.5rem;
            font-weight: bold;
            z-index: 1000;
            animation: popIn 0.5s ease-out;
            text-align: center;
        `;
        
        notification.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 10px;">${upgrade.icon}</div>
            <div>${upgrade.name}</div>
            <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.8;">${upgrade.desc}</div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.5s ease-out forwards';
            setTimeout(() => notification.remove(), 500);
        }, 2500);
    },

    spawnBoss() {
        if (!this.gameInstance) return;
        
        // Tạo boss mạnh gấp 3 lần
        const boss = {
            x: this.gameInstance.canvas.width / 2,
            y: this.gameInstance.canvas.height / 2,
            vx: 0,
            vy: 0,
            radius: 30,
            maxHp: 500,
            hp: 500,
            damage: 50,
            speed: 2,
            isBoss: true,
            type: 'elite'
        };

        if (this.gameInstance.enemies) {
            this.gameInstance.enemies.push(boss);
            console.log('🎯 Boss đã xuất hiện!');
        }
    },

    getGameStats() {
        return {
            totalUpgrades: this.upgradeSystem.getUpgradeCount(),
            activeUpgrades: this.upgradeSystem.getActiveUpgradesByName(),
            upgradeTiers: this.getUpgradeTierDistribution()
        };
    },

    getUpgradeTierDistribution() {
        const distribution = {};
        this.upgradeSystem.activeUpgrades.forEach(u => {
            const tier = u.rarity.name;
            distribution[tier] = (distribution[tier] || 0) + 1;
        });
        return distribution;
    },

    // Synergy system - kích hoạt combo bonus
    checkSynergies() {
        const synergies = this.upgradeSystem.getUpgradesSynergy();
        synergies.forEach(s => {
            console.log(`⚡ Synergy: ${s.name} - ${s.bonus}`);
        });
        return synergies;
    }
};

// Thêm animations vào HTML
if (document.head) {
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes popIn {
            0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
            50% { transform: translate(-50%, -50%) scale(1.1); }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        
        @keyframes fadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Export
if (typeof window !== 'undefined') {
    window.GameUpgradeIntegration = GameUpgradeIntegration;
}
