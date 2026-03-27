import React, { useState } from 'react';
import { Card } from '../components/Card';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './History.css';

type HistoryFilter = 'all' | 'active' | 'completed' | 'punished';

interface HistoryItem {
  id: string;
  task: string;
  partner: string;
  date: string;
  time: string;
  location: string;
  status: 'active' | 'completed' | 'punished';
  reward?: string;
  punishment?: string;
}

const MOCK_HISTORY: HistoryItem[] = [
  {
    id: '1',
    task: 'Массаж',
    partner: 'Александр',
    date: '27 марта',
    time: 'Вечером',
    location: 'В спальне',
    status: 'active',
    reward: '100 токенов',
    punishment: 'Доп. задание',
  },
  {
    id: '2',
    task: 'Романтический ужин',
    partner: 'Обоим',
    date: '26 марта',
    time: 'Вечером',
    location: 'На кухне',
    status: 'completed',
    reward: '150 токенов',
  },
  {
    id: '3',
    task: 'Признание в любви',
    partner: 'Мария',
    date: '25 марта',
    time: 'Перед сном',
    location: 'В гостиной',
    status: 'punished',
    punishment: 'Ограничение',
  },
  {
    id: '4',
    task: 'Танец',
    partner: 'Александр',
    date: '24 марта',
    time: 'Вечером',
    location: 'В спальне',
    status: 'completed',
    reward: 'Поцелуй',
  },
];

export const History: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<HistoryFilter>('all');

  const filteredHistory = filter === 'all' 
    ? MOCK_HISTORY 
    : MOCK_HISTORY.filter(item => item.status === filter);

  const stats = {
    active: MOCK_HISTORY.filter(h => h.status === 'active').length,
    completed: MOCK_HISTORY.filter(h => h.status === 'completed').length,
    punished: MOCK_HISTORY.filter(h => h.status === 'punished').length,
  };

  return (
    <div className="history">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <header className="history-header">
        <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <h1 className="history-title">📜 История</h1>
        <div className="history-header-spacer" />
      </header>

      <div className="history-content">
        {/* Stats */}
        <div className="history-stats">
          <div className="stat-card">
            <span className="stat-value">{stats.active}</span>
            <span className="stat-label">Активных</span>
          </div>
          <div className="stat-card completed">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Выполнено</span>
          </div>
          <div className="stat-card punished">
            <span className="stat-value">{stats.punished}</span>
            <span className="stat-label">Наказаний</span>
          </div>
        </div>

        {/* Filter */}
        <div className="history-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => { haptic.light(); setFilter('all'); }}
          >
            Все
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => { haptic.light(); setFilter('active'); }}
          >
            ⏳ Активные
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => { haptic.light(); setFilter('completed'); }}
          >
            ✅ Выполненные
          </button>
          <button
            className={`filter-btn ${filter === 'punished' ? 'active' : ''}`}
            onClick={() => { haptic.light(); setFilter('punished'); }}
          >
            ⚠️ Наказания
          </button>
        </div>

        {/* History List */}
        <div className="history-list">
          {filteredHistory.length === 0 ? (
            <Card variant="glass" className="history-empty">
              <span className="empty-icon">📭</span>
              <p>Нет заданий в этой категории</p>
            </Card>
          ) : (
            filteredHistory.map(item => (
              <Card 
                key={item.id} 
                variant="neumorphic" 
                className={`history-item status-${item.status}`}
              >
                <div className="history-item-header">
                  <div className="history-item-main">
                    <span className="history-item-task">{item.task}</span>
                    <span className="history-item-partner">{item.partner}</span>
                  </div>
                  <span className={`history-item-badge status-${item.status}`}>
                    {item.status === 'active' && '⏳'}
                    {item.status === 'completed' && '✅'}
                    {item.status === 'punished' && '⚠️'}
                  </span>
                </div>
                
                <div className="history-item-details">
                  <div className="detail-row">
                    <span className="detail-icon">📅</span>
                    <span>{item.date}, {item.time}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-icon">📍</span>
                    <span>{item.location}</span>
                  </div>
                </div>

                {item.reward && (
                  <div className="history-item-reward">
                    <span className="reward-icon">🎁</span>
                    <span>{item.reward}</span>
                  </div>
                )}

                {item.punishment && (
                  <div className="history-item-punishment">
                    <span className="punish-icon">⚠️</span>
                    <span>{item.punishment}</span>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
