// ===== UPGRADE INTEGRATION - KÍCH HOẠT HIỆU ỨNG NÂNG CẤP VÀO GAME =====

class UpgradeIntegration {
    constructor(game) {
        this.game = game;
        this.upgradeSystem = null;
        this.upgradeUI = null;
        this.initalized = false;
    }

    init(upgradeSystem, upgradeUI) {
        this.upgradeSystem = upgradeSystem;
        this.upgradeUI = upgradeUI;
        this.initalized = true;
    }

    applyUpgradeToGame(upgrade) {
        if (!this.game || !this.game.player) return;

        const stats = upgrade.stats || {};
        const player = this.game.player;

        // ========== STAT MODIFICATIONS ==========
        
        // Health / Survival Stats
        if (stats.maxHp) player.maxHp += stats.maxHp;
        if (stats.hpMultiplier) player.maxHp *= stats.hpMultiplier;
        if (stats.damageReduction) player.damageReduction = (player.damageReduction || 0) + stats.damageReduction;
        if (stats.regenHp) player.regenHp = stats.regenHp;
        if (stats.regenInterval) player.regenInterval = stats.regenInterval;
        if (stats.thornsReflect) player.thornsReflect = stats.thornsReflect;

        // Movement & Vision
        if (stats.speedBoost) player.speed *= (1 + stats.speedBoost);
        if (stats.visionRange) player.visionRange *= (1 + stats.visionRange);
        if (stats.survivalSpeed) this.game.survivalSpeed = stats.survivalSpeed;
        if (stats.survivalThreshold) this.game.survivalThreshold = stats.survivalThreshold;

        // Damage & Attack
        if (stats.damageBoost) player.damage *= (1 + stats.damageBoost);
        if (stats.damageMultiplier) player.damage *= stats.damageMultiplier;
        if (stats.fireRateBoost) player.fireRate *= (1 + stats.fireRateBoost);
        if (stats.knockbackBoost) player.knockback *= (1 + stats.knockbackBoost);

        // Critical Strikes
        if (stats.critChance) player.critChance = (player.critChance || 0) + stats.critChance;
        if (stats.critDamage) player.critDamage = stats.critDamage;
        if (stats.everyThirdShotCrit) player.everyThirdShotCrit = true;
        if (stats.autoCrit) player.autoCrit = true;

        // Projectile Enhancements
        if (stats.projectileCount) player.projectileCount = (player.projectileCount || 1) + stats.projectileCount;
        if (stats.pierceCount) player.pierceCount = (player.pierceCount || 0) + stats.pierceCount;
        if (stats.pierceNoDmgLoss) player.pierceNoDmgLoss = true;
        if (stats.projectileSize) player.projectileSize = (player.projectileSize || 1) * stats.projectileSize;
        if (stats.projectileSpeed) player.projectileSpeed = stats.projectileSpeed;
        if (stats.backshots) player.backshots = (player.backshots || 0) + stats.backshots;
        if (stats.dualShot) player.dualShot = true;
        if (stats.ricochet) player.ricochet = true;
        if (stats.homing) player.homing = true;
        if (stats.doubleShot) player.doubleShot = stats.doubleShot;
        if (stats.swordBeam) player.swordBeam = true;
        if (stats.shatterCount) player.shatterCount = stats.shatterCount;

        // Elemental Effects
        if (stats.burnChance) player.burnChance = stats.burnChance;
        if (stats.burnDamage) player.burnDamage = stats.burnDamage;
        if (stats.burnDuration) player.burnDuration = stats.burnDuration;
        if (stats.chillChance) player.chillChance = stats.chillChance;
        if (stats.chillSlow) player.chillSlow = stats.chillSlow;
        if (stats.chillDuration) player.chillDuration = stats.chillDuration;
        if (stats.chainCount) player.chainCount = stats.chainCount;
        if (stats.poisonDamage) player.poisonDamage = stats.poisonDamage;
        if (stats.poisonDuration) player.poisonDuration = stats.poisonDuration;

        // Aura Effects
        if (stats.auraActive) {
            player.aura = {
                type: stats.auraType,
                radius: stats.auraRadius,
                damage: stats.auraDamage,
                slow: stats.auraSlow
            };
        }

        // Special Abilities
        if (stats.abilitySpeedBoost) player.abilitySpeedBoost = (player.abilitySpeedBoost || 0) + stats.abilitySpeedBoost;
        if (stats.abilityDuration) player.abilityDuration = (player.abilityDuration || 1) * (1 + stats.abilityDuration);
        if (stats.dodgeChance) player.dodgeChance = (player.dodgeChance || 0) + stats.dodgeChance;
        if (stats.lifeSteal) player.lifeSteal = stats.lifeSteal;
        if (stats.executionDamage) player.executionDamage = stats.executionDamage;
        if (stats.executionThreshold) player.executionThreshold = stats.executionThreshold;

        // EXP & Resources
        if (stats.expRange) player.expRange *= (1 + stats.expRange);
        if (stats.expMultiplier) player.expMultiplier = (player.expMultiplier || 1) * (1 + stats.expMultiplier);
        if (stats.expDecay) player.expDecay = stats.expDecay;
        if (stats.expCost) player.expCost = stats.expCost;

        // Orbital/Companion Weapons
        if (stats.orbital) {
            if (!player.orbitals) player.orbitals = [];
            player.orbitals.push({
                type: stats.orbital,
                count: stats.orbitalCount || 1,
                damage: stats.orbitalDamage || 1
            });
        }

        // Special Effects
        if (stats.stillnessMode) player.stillnessMode = true;
        if (stats.slowImmunity) player.slowImmunity = true;
        if (stats.wallBounce) player.wallBounce = true;
        if (stats.karmaReflect) player.karmaReflect = true;
        if (stats.noAutoAttack) player.noAutoAttack = true;
        if (stats.mustMove) player.mustMove = true;
        if (stats.damageScaleWithExp) player.damageScaleWithExp = true;
        if (stats.hpToSpeed) player.hpToSpeed = true;
        if (stats.scale) player.scale = stats.scale;
        if (stats.hitboxSize) player.hitboxSize = stats.hitboxSize;

        // Boss-related
        if (stats.bossKiller) player.bossKiller = stats.bossKiller;
        if (stats.bossDodge) player.bossDodge = stats.bossDodge;
        if (stats.huntersMark) player.huntersMark = stats.huntersMark;
        if (stats.vengeance) player.vengeance = stats.vengeance;
        if (stats.extraLife) player.extraLife = true;

        // Ultimate Abilities
        if (stats.superCharge) {
            player.superCharge = true;
            player.superChargeExp = stats.superChargeExp;
            player.superChargeDamage = stats.superChargeDamage;
        }
        if (stats.meteorShower) player.meteorShower = true;
        if (stats.prism) player.prism = stats.prism;
        if (stats.nirvana) player.nirvana = true;
        if (stats.nirvanaTime) player.nirvanaTime = stats.nirvanaTime;

        // Curse Effects
        if (stats.curse) {
            if (!player.curses) player.curses = [];
            player.curses.push(upgrade.id);
        }
        if (stats.globalSlow) player.globalSlow = stats.globalSlow;
        if (stats.selfDamage) player.selfDamage = stats.selfDamage;
        if (stats.armor) player.armor = stats.armor;
        if (stats.projectileDust) player.projectileDust = true;
        if (stats.parasiteSpawn) player.parasiteSpawn = stats.parasiteSpawn;
        if (stats.pandoraRewards) {
            player.pandoraRewards = stats.pandoraRewards;
            player.pandoraEnemies = stats.pandoraEnemies;
        }
    }

    grantUpgrade(upgrade) {
        // Apply to upgrade system
        const applied = this.upgradeSystem.applyUpgrade(upgrade);
        if (!applied) return false;

        // Apply to game
        this.applyUpgradeToGame(upgrade);

        // Show UI feedback
        if (this.upgradeUI) {
            this.upgradeUI.showUpgradeNotification(upgrade);
            
            // Update panel if exists
            const panel = document.getElementById('upgrade-panel');
            if (panel) {
                this.upgradeUI.updateUpgradePanel(this.upgradeSystem.activeUpgrades);
            }

            // Check for synergies
            const synergies = this.upgradeSystem.getUpgradesSynergy();
            if (synergies.length > 0) {
                this.upgradeUI.createSynergyToast(synergies);
            }
        }

        return true;
    }

    showLevelUpModal(onSelect) {
        const upgrades = this.upgradeSystem.getRandomUpgrades(3);
        
        if (!this.upgradeUI) {
            onSelect(upgrades[0]);
            return;
        }

        const modal = this.upgradeUI.createLevelUpModal(upgrades, (selectedUpgrade) => {
            this.grantUpgrade(selectedUpgrade);
            onSelect(selectedUpgrade);
        });

        document.body.appendChild(modal);
    }

    getPlayerStat(statKey, defaultValue = 0) {
        return this.upgradeSystem.getStat(statKey, defaultValue);
    }

    hasUpgrade(upgradeId) {
        return this.upgradeSystem.hasUpgrade(upgradeId);
    }

    getActiveSummary() {
        const activeCount = this.upgradeSystem.getActiveUpgradeCount();
        const names = this.upgradeSystem.getActiveUpgradeNames();
        const synergies = this.upgradeSystem.getUpgradesSynergy();

        return {
            count: activeCount,
            names: names,
            synergies: synergies
        };
    }
}

// Export
if (typeof window !== 'undefined') {
    window.UpgradeIntegration = UpgradeIntegration;
}
