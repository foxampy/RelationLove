import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './BurgerMenu.css';

const menuItems = [
  { path: '/hub', icon: '🏠', label: 'Главная' },
  { path: '/tasks', icon: '📋', label: 'Задания' },
  { path: '/games', icon: '🎮', label: 'Игры' },
  { path: '/couple', icon: '💑', label: 'Пара' },
  { path: '/history', icon: '📜', label: 'История' },
  { path: '/profile', icon: '👤', label: 'Профиль' },
  { path: '/settings', icon: '⚙️', label: 'Настройки' },
];

interface BurgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BurgerMenu: React.FC<BurgerMenuProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { haptic } = useTelegramWebApp();

  const handleNavigate = (path: string) => {
    haptic.medium();
    navigate(path);
    onClose();
  };

  return (
    <>
      <div 
        className={`menu-overlay ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
      />
      <nav className={`burger-menu ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <div className="menu-logo">
            <span className="logo-icon">💖</span>
            <span className="logo-text">RelationLove</span>
          </div>
          <button className="menu-close" onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className="menu-items">
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                className={`menu-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigate(item.path)}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <span className="menu-item-icon">{item.icon}</span>
                <span className="menu-item-label">{item.label}</span>
                {isActive && <span className="menu-item-indicator" />}
              </button>
            );
          })}
        </div>
        
        <div className="menu-footer">
          <div className="menu-tokens">
            <span className="token-icon">🪙</span>
            <span className="token-count">1,250</span>
            <span className="token-label">токенов</span>
          </div>
        </div>
      </nav>
    </>
  );
};

interface BurgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export const BurgerButton: React.FC<BurgerButtonProps> = ({ isOpen, onClick }) => {
  const { haptic } = useTelegramWebApp();
  
  const handleClick = () => {
    haptic.light();
    onClick();
  };

  return (
    <button className={`burger-button ${isOpen ? 'open' : ''}`} onClick={handleClick}>
      <span className="burger-line" />
      <span className="burger-line" />
      <span className="burger-line" />
    </button>
  );
};
