import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './Settings.css';

const toggleItems = [
  { id: 'notifications', label: 'Уведомления', icon: '🔔', default: true },
  { id: 'haptic', label: 'Haptic Feedback', icon: '📳', default: true },
  { id: 'privacy', label: 'Приватный профиль', icon: '🔒', default: false },
  { id: 'analytics', label: 'Аналитика', icon: '📊', default: true },
];

const linkItems = [
  { id: 'account', label: 'Аккаунт', icon: '👤' },
  { id: 'privacy', label: 'Конфиденциальность', icon: '🛡️' },
  { id: 'language', label: 'Язык', icon: '🌐', value: 'Русский' },
  { id: 'support', label: 'Поддержка', icon: '💬' },
  { id: 'about', label: 'О приложении', icon: 'ℹ️' },
];

export const Settings: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    notifications: true,
    haptic: true,
    privacy: false,
    analytics: true,
  });

  const handleToggle = (id: string) => {
    haptic.light();
    setToggles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLinkClick = () => {
    haptic.medium();
  };

  return (
    <div className="settings">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <div className="settings-content">
        <header className="settings-header">
          <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          <h1 className="settings-title">⚙️ Настройки</h1>
          <div className="settings-header-spacer" />
        </header>

        {/* Notifications Section */}
        <Card variant="neumorphic" className="settings-section">
          <h3 className="settings-section-title">🔔 Уведомления</h3>
          
          <div className="settings-list">
            {toggleItems.map(item => (
              <div 
                key={item.id}
                className="settings-list-item"
                onClick={() => handleToggle(item.id)}
              >
                <div className="settings-item-left">
                  <span className="settings-item-icon">{item.icon}</span>
                  <span className="settings-item-label">{item.label}</span>
                </div>
                <div className={`toggle-switch ${toggles[item.id] ? 'active' : ''}`}>
                  <div className="toggle-knob" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Account Section */}
        <Card variant="glass" className="settings-section">
          <h3 className="settings-section-title">👤 Аккаунт</h3>
          
          <div className="settings-links">
            {linkItems.map(item => (
              <button
                key={item.id}
                className="settings-link-item"
                onClick={handleLinkClick}
              >
                <div className="settings-link-left">
                  <span className="settings-link-icon">{item.icon}</span>
                  <span className="settings-link-label">{item.label}</span>
                </div>
                <div className="settings-link-right">
                  {item.value && (
                    <span className="settings-link-value">{item.value}</span>
                  )}
                  <span className="settings-link-arrow">→</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Data Section */}
        <Card variant="neumorphic" className="settings-section">
          <h3 className="settings-section-title">💾 Данные</h3>
          
          <div className="settings-data-info">
            <div className="data-row">
              <span className="data-label">Задания выполнено</span>
              <span className="data-value">24</span>
            </div>
            <div className="data-row">
              <span className="data-label">Дней в приложении</span>
              <span className="data-value">45</span>
            </div>
            <div className="data-row">
              <span className="data-label">Занято памяти</span>
              <span className="data-value">12 MB</span>
            </div>
          </div>
          
          <Button variant="secondary" size="small" fullWidth className="settings-data-btn">
            🗑️ Очистить кэш
          </Button>
        </Card>

        {/* Danger Zone */}
        <Card variant="glass" className="settings-section danger-zone">
          <h3 className="settings-section-title danger">⚠️ Опасная Зона</h3>
          
          <div className="danger-actions">
            <Button variant="secondary" size="small" fullWidth className="danger-btn">
              📥 Экспорт данных
            </Button>
            <Button variant="danger" size="small" fullWidth className="danger-btn">
              🗑️ Удалить аккаунт
            </Button>
          </div>
        </Card>

        {/* App Version */}
        <p className="settings-version">Version 1.0.0 MVP</p>
      </div>
    </div>
  );
};
