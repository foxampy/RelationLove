import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import { currentUser, mockStats } from '../data/mockData';
import './Profile.css';

const achievements = [
  { id: 1, icon: '🔥', title: 'Неделя страсти', desc: '7 дней подряд', unlocked: true },
  { id: 2, icon: '💖', title: 'Романтик', desc: '25 романтических заданий', unlocked: true },
  { id: 3, icon: '🎯', title: 'Мастер', desc: '50 выполненных заданий', unlocked: false },
  { id: 4, icon: '⭐', title: 'Легенда', desc: '100 дней подряд', unlocked: false },
];

const menuItems = [
  { icon: '📔', label: 'Мой дневник', path: '/diary' },
  { icon: '🏆', label: 'Достижения', path: '/achievements' },
  { icon: '📊', label: 'Статистика', path: '/stats' },
  { icon: '🎁', label: 'Магазин', path: '/store' },
  { icon: '❓', label: 'Помощь', path: '/help' },
];

export const Profile: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = (path: string) => {
    haptic.light();
  };

  return (
    <div className="profile">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <div className="profile-content">
        <header className="profile-header">
          <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        </header>

        <div className="profile-avatar-wrapper">
          <img 
            src={currentUser.avatar} 
            alt={currentUser.firstName}
            className="profile-avatar"
          />
          <div className="profile-status">🟢</div>
        </div>
        
        <h1 className="profile-name">
          {currentUser.firstName} {currentUser.lastName}
        </h1>
        <p className="profile-username">@{currentUser.username}</p>
        
        <div className="profile-level">
          <div className="level-badge">
            <span className="level-icon">👑</span>
            <span className="level-text">Уровень 5</span>
          </div>
          <div className="level-progress">
            <div className="level-progress-bar" style={{ width: '60%' }} />
          </div>
          <span className="level-xp">300/500 XP</span>
        </div>

        {/* Stats Grid */}
        <Card variant="glass" className="profile-stats-card">
          <div className="profile-stats-grid">
            <div className="profile-stat">
              <span className="profile-stat-icon">🎯</span>
              <span className="profile-stat-value">{mockStats.tasksCompleted}</span>
              <span className="profile-stat-label">Заданий</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon">🪙</span>
              <span className="profile-stat-value">{mockStats.totalPoints}</span>
              <span className="profile-stat-label">Токены</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon">🔥</span>
              <span className="profile-stat-value">{mockStats.streakDays}</span>
              <span className="profile-stat-label">Дней</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-icon">💖</span>
              <span className="profile-stat-value">{mockStats.relationshipScore}%</span>
              <span className="profile-stat-label">Любовь</span>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card variant="neumorphic" className="achievements-card">
          <div className="achievements-header">
            <h3 className="achievements-title">🏆 Достижения</h3>
            <span className="achievements-count">
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </span>
          </div>
          
          <div className="achievements-grid">
            {achievements.map(achievement => (
              <div 
                key={achievement.id}
                className={`achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon-wrapper">
                  <span className="achievement-icon">{achievement.icon}</span>
                </div>
                <span className="achievement-title">{achievement.title}</span>
                <span className="achievement-desc">{achievement.desc}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Menu */}
        <div className="profile-menu">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className="profile-menu-item"
              onClick={() => handleMenuClick(item.path)}
            >
              <span className="profile-menu-icon">{item.icon}</span>
              <span className="profile-menu-label">{item.label}</span>
              <span className="profile-menu-arrow">→</span>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <Button variant="secondary" size="large" fullWidth className="logout-btn">
          🚪 Выйти
        </Button>
      </div>
    </div>
  );
};
