// ===== UPGRADE UI COMPONENT - HỆ THỐNG HIỂN THỊ & TƯƠNG TÁC NÂNG CẤP =====

class UpgradeUI {
    constructor() {
        this.modalElement = null;
        this.cardElements = [];
    }

    createUpgradeCard(upgrade) {
        const rarity = upgrade.rarity;
        
        const card = document.createElement('div');
        card.className = 'upgrade-card';
        card.style.cssText = `
            background: ${rarity.bgColor};
            border: 2px solid ${rarity.borderColor};
            border-radius: 12px;
            padding: 20px;
            width: 280px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
            overflow: hidden;
            box-shadow: 0 0 20px ${rarity.glowColor};
        `;

        // Background animation
        const shimmer = document.createElement('div');
        shimmer.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, ${rarity.color}33, transparent);
            animation: shimmer 3s infinite;
        `;
        card.appendChild(shimmer);

        // Content
        const content = document.createElement('div');
        content.style.position = 'relative';
        content.style.zIndex = '2';
        content.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                <div style="font-size: 3rem;">${upgrade.icon}</div>
                <div style="background: ${rarity.color}; color: white; padding: 4px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: bold;">
                    ${rarity.name}
                </div>
            </div>

            <h3 style="margin: 0 0 8px 0; font-size: 1.2rem; color: white; font-weight: bold;">
                ${upgrade.name}
            </h3>

            <p style="margin: 0; color: #cbd5e1; font-size: 0.95rem; line-height: 1.4;">
                ${upgrade.desc}
            </p>

            <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid ${rarity.borderColor};">
                <span style="font-size: 0.85rem; color: #94a3b8;">ID: #${upgrade.id}</span>
            </div>
        `;
        
        card.appendChild(content);

        // Hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.05)';
            card.style.boxShadow = `0 15px 40px ${rarity.glowColor}`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = `0 0 20px ${rarity.glowColor}`;
        });

        return card;
    }

    createLevelUpModal(upgrades, onSelect) {
        const modal = document.createElement('div');
        modal.id = 'level-up-modal';
        modal.style.cssText = `
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(8px);
            z-index: 50;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        `;

        // Header
        const header = document.createElement('div');
        header.style.cssText = `
            text-align: center;
            margin-bottom: 40px;
            animation: slideDown 0.4s ease-out;
        `;
        header.innerHTML = `
            <h2 style="margin: 0 0 10px 0; font-size: 2.5rem; background: linear-gradient(to right, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                ⭐ NÂNG CẤP NHÂN VẬT ⭐
            </h2>
            <p style="margin: 0; color: #94a3b8; font-size: 1.1rem;">
                Chọn 1 trong 3 nâng cấp để tiếp tục hành trình
            </p>
        `;
        modal.appendChild(header);

        // Cards container
        const cardsContainer = document.createElement('div');
        cardsContainer.style.cssText = `
            display: flex;
            gap: 30px;
            justify-content: center;
            flex-wrap: wrap;
            max-width: 1000px;
            margin-bottom: 40px;
        `;

        upgrades.forEach((upgrade, index) => {
            const card = this.createUpgradeCard(upgrade);
            card.style.animation = `slideUp 0.4s ease-out ${index * 0.1}s both`;
            
            card.addEventListener('click', () => {
                modal.style.animation = 'fadeOut 0.3s ease-out forwards';
                setTimeout(() => {
                    modal.remove();
                    onSelect(upgrade);
                }, 300);
            });

            cardsContainer.appendChild(card);
        });

        modal.appendChild(cardsContainer);

        // Add styles
        this.addAnimationStyles();

        return modal;
    }

    addAnimationStyles() {
        if (document.getElementById('upgrade-animations')) return;

        const style = document.createElement('style');
        style.id = 'upgrade-animations';
        style.innerHTML = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }

            @keyframes slideDown {
                from { 
                    opacity: 0; 
                    transform: translateY(-30px); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0); 
                }
            }

            @keyframes slideUp {
                from { 
                    opacity: 0; 
                    transform: translateY(30px) scale(0.9); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0) scale(1); 
                }
            }

            @keyframes shimmer {
                0% { left: -100%; }
                50% { left: 100%; }
                100% { left: 100%; }
            }

            @keyframes glow {
                0%, 100% { box-shadow: 0 0 20px currentColor; }
                50% { box-shadow: 0 0 40px currentColor; }
            }

            .upgrade-card {
                transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            }

            .upgrade-card:active {
                transform: scale(0.95) !important;
            }

            .upgrade-notification {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                padding: 30px 50px;
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(30, 41, 59, 0.8));
                border: 2px solid;
                border-radius: 16px;
                font-size: 1.5rem;
                font-weight: bold;
                z-index: 100;
                animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                text-align: center;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
            }

            @keyframes popIn {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                50% {
                    transform: translate(-50%, -50%) scale(1.1);
                }
                100% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }

            @keyframes popOut {
                0% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0);
                }
            }

            .upgrade-notification.out {
                animation: popOut 0.4s ease-out forwards;
            }
        `;
        document.head.appendChild(style);
    }

    showUpgradeNotification(upgrade) {
        const rarity = upgrade.rarity;
        const notification = document.createElement('div');
        notification.className = 'upgrade-notification';
        notification.style.borderColor = rarity.borderColor;
        notification.style.color = rarity.color;
        notification.innerHTML = `
            <div>${upgrade.icon}</div>
            <div style="margin-top: 10px;">✨ ${upgrade.name} ✨</div>
            <div style="font-size: 0.9rem; color: #cbd5e1; margin-top: 5px;">${upgrade.desc}</div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('out');
            setTimeout(() => notification.remove(), 400);
        }, 2000);
    }

    createUpgradeListPanel() {
        const panel = document.createElement('div');
        panel.id = 'upgrade-panel';
        panel.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: rgba(30, 41, 59, 0.9);
            border: 2px solid #3b82f6;
            border-radius: 12px;
            padding: 20px;
            max-width: 300px;
            max-height: 400px;
            overflow-y: auto;
            z-index: 30;
            backdrop-filter: blur(10px);
            box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
        `;

        const title = document.createElement('h3');
        title.style.cssText = `
            margin: 0 0 15px 0;
            color: #3b82f6;
            font-size: 1rem;
            border-bottom: 1px solid #3b82f6;
            padding-bottom: 10px;
        `;
        title.textContent = '📊 Nâng Cấp Hiện Tại';
        panel.appendChild(title);

        const listContainer = document.createElement('div');
        listContainer.id = 'upgrade-list';
        listContainer.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 8px;
        `;
        panel.appendChild(listContainer);

        return panel;
    }

    updateUpgradePanel(upgrades) {
        const listContainer = document.getElementById('upgrade-list');
        if (!listContainer) return;

        listContainer.innerHTML = '';
        
        upgrades.forEach(upgrade => {
            const item = document.createElement('div');
            item.style.cssText = `
                padding: 8px 12px;
                background: ${upgrade.rarity.bgColor};
                border: 1px solid ${upgrade.rarity.borderColor};
                border-radius: 6px;
                font-size: 0.85rem;
                color: ${upgrade.rarity.color};
                display: flex;
                gap: 8px;
                align-items: center;
                transition: all 0.2s;
            `;
            item.innerHTML = `
                <span style="font-size: 1.1rem;">${upgrade.icon}</span>
                <span>${upgrade.name}</span>
            `;
            listContainer.appendChild(item);
        });
    }

    createSynergyToast(synergies) {
        if (synergies.length === 0) return;

        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, rgba(168, 85, 247, 0.95), rgba(139, 92, 246, 0.95));
            border: 2px solid #a855f7;
            border-radius: 12px;
            padding: 20px 30px;
            color: white;
            font-weight: bold;
            z-index: 40;
            animation: slideDown 0.4s ease-out;
            max-width: 500px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(168, 85, 247, 0.4);
        `;

        let content = '<div style="font-size: 1.2rem; margin-bottom: 10px;">⚡ SYNERGY ACTIVATED! ⚡</div>';
        synergies.forEach(s => {
            content += `<div style="font-size: 0.95rem; margin: 5px 0;">${s.name}: ${s.bonus}</div>`;
        });

        toast.innerHTML = content;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideUp 0.4s ease-out forwards';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
}

// Export
if (typeof window !== 'undefined') {
    window.UpgradeUI = UpgradeUI;
}
