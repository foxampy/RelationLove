import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import { mockStats, currentUser } from '../data/mockData';
import './Hub.css';

const quickActions = [
  { path: '/wheel', icon: '🎡', label: 'Колесо', color: '#FF4D6D' },
  { path: '/couple', icon: '💑', label: 'Пара', color: '#FF8FA3' },
  { path: '/tasks', icon: '📋', label: 'Задания', color: '#4CD964' },
  { path: '/history', icon: '📜', label: 'История', color: '#FF9500' },
  { path: '/games', icon: '🎮', label: 'Игры', color: '#5AC8FA' },
  { path: '/store', icon: '🎁', label: 'Магазин', color: '#FF2E63' },
];

export const Hub: React.FC = () => {
  const navigate = useNavigate();
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleQuickAction = (path: string) => {
    haptic.light();
    navigate(path);
  };

  return (
    <div className="hub">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <div className="hub-content">
        <header className="hub-header">
          <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          
          <div className="hub-greeting">
            <span className="greeting-emoji">👋</span>
            <div>
              <p className="greeting-label">Привет,</p>
              <h1 className="greeting-name">{currentUser.firstName}</h1>
            </div>
          </div>
          
          <button 
            className="hub-avatar"
            onClick={() => navigate('/profile')}
          >
            <img src={currentUser.avatar} alt="Avatar" />
          </button>
        </header>

        {/* Stats Card */}
        <Card variant="glass" className="stats-card">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-icon">🔥</span>
              <span className="stat-value">{mockStats.streakDays}</span>
              <span className="stat-label">Дней</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-icon">🪙</span>
              <span className="stat-value">{mockStats.totalPoints}</span>
              <span className="stat-label">Токены</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-icon">💖</span>
              <span className="stat-value">{mockStats.relationshipScore}%</span>
              <span className="stat-label">Любовь</span>
            </div>
          </div>
        </Card>

        {/* Daily Task Preview */}
        <Card variant="neumorphic" className="daily-task-card">
          <div className="daily-task-header">
            <span className="daily-task-icon">🎯</span>
            <div>
              <h3 className="daily-task-title">Задание дня</h3>
              <p className="daily-task-subtitle">Выполните сегодня</p>
            </div>
          </div>
          <div className="daily-task-content">
            <p className="daily-task-text">
              Напишите 5 причин, почему вы любите своего партнёра
            </p>
            <Button 
              variant="primary" 
              size="small"
              onClick={() => navigate('/tasks')}
            >
              К заданиям
            </Button>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <h2 className="section-title">Быстрые действия</h2>
          <div className="quick-actions-grid">
            {quickActions.map(action => (
              <button
                key={action.path}
                className="quick-action-btn"
                onClick={() => handleQuickAction(action.path)}
              >
                <span 
                  className="quick-action-icon"
                  style={{ 
                    background: `rgba(${hexToRgb(action.color)}, 0.15)`,
                    color: action.color
                  }}
                >
                  {action.icon}
                </span>
                <span className="quick-action-label">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Partner Preview */}
        <Card variant="glass" className="partner-preview-card" onClick={() => navigate('/couple')}>
          <div className="partner-preview-content">
            <div className="partner-info">
              <img 
                src="https://placehold.co/60x60/FF8FA3/FFFFFF?text=M" 
                alt="Partner"
                className="partner-avatar"
              />
              <div>
                <h3 className="partner-name">Мария</h3>
                <p className="partner-status">🟢 Онлайн</p>
              </div>
            </div>
            <div className="partner-actions">
              <button className="partner-action-btn">💌</button>
              <button className="partner-action-btn">💖</button>
              <button className="partner-action-btn">🎁</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '255, 255, 255';
}
