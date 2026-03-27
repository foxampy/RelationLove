import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import { mockCouple } from '../data/mockData';
import './Couple.css';

export const Couple: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteStep, setInviteStep] = useState<'method' | 'search' | 'sent'>('method');
  const [searchQuery, setSearchQuery] = useState('');

  const daysTogether = Math.floor(
    (new Date().getTime() - new Date(mockCouple.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );

  const handleInvite = () => {
    haptic.medium();
    setShowInviteModal(true);
  };

  const handleSearch = () => {
    haptic.light();
    setInviteStep('search');
  };

  const handleSendInvite = () => {
    haptic.success();
    setInviteStep('sent');
  };

  return (
    <div className="couple">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <div className="couple-content">
        <header className="couple-header">
          <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          <h1 className="couple-title">💑 Ваша Пара</h1>
          <div className="couple-header-spacer" />
        </header>
        
        <p className="couple-subtitle">Вместе уже {daysTogether} дней</p>

        {/* Couple Profile */}
        <Card variant="glass" className="couple-profile-card">
          <div className="couple-avatars">
            <div className="avatar-wrapper partner-a">
              <img 
                src={mockCouple.partnerA.avatar} 
                alt={mockCouple.partnerA.firstName}
              />
              <span className="avatar-name">{mockCouple.partnerA.firstName.charAt(0)}</span>
            </div>
            <div className="couple-heart">💖</div>
            <div className="avatar-wrapper partner-b">
              <img 
                src={mockCouple.partnerB.avatar} 
                alt={mockCouple.partnerB.firstName}
              />
              <span className="avatar-name">{mockCouple.partnerB.firstName.charAt(0)}</span>
            </div>
          </div>
          
          <div className="couple-names">
            <span className="couple-name">{mockCouple.partnerA.firstName}</span>
            <span className="couple-and">&</span>
            <span className="couple-name">{mockCouple.partnerB.firstName}</span>
          </div>

          <div className="couple-stats">
            <div className="couple-stat">
              <span className="couple-stat-value">{daysTogether}</span>
              <span className="couple-stat-label">Дней вместе</span>
            </div>
            <div className="couple-stat-divider" />
            <div className="couple-stat">
              <span className="couple-stat-value">24</span>
              <span className="couple-stat-label">Заданий</span>
            </div>
            <div className="couple-stat-divider" />
            <div className="couple-stat">
              <span className="couple-stat-value">89%</span>
              <span className="couple-stat-label">Гармония</span>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="couple-actions-grid">
          <button className="couple-action-btn" onClick={() => haptic.light()}>
            <span className="couple-action-icon">💌</span>
            <span className="couple-action-label">Сообщение</span>
          </button>
          <button className="couple-action-btn" onClick={() => haptic.light()}>
            <span className="couple-action-icon">🎁</span>
            <span className="couple-action-label">Подарок</span>
          </button>
          <button className="couple-action-btn" onClick={() => haptic.light()}>
            <span className="couple-action-icon">💖</span>
            <span className="couple-action-label">Комплимент</span>
          </button>
          <button className="couple-action-btn" onClick={() => haptic.light()}>
            <span className="couple-action-icon">📸</span>
            <span className="couple-action-label">Фото</span>
          </button>
        </div>

        {/* Shared Space */}
        <Card variant="neumorphic" className="shared-space-card">
          <h3 className="shared-space-title">🏠 Общее Пространство</h3>
          
          <div className="shared-space-items">
            <div className="shared-space-item">
              <span className="shared-space-icon">📔</span>
              <div>
                <span className="shared-space-label">Общий дневник</span>
                <span className="shared-space-desc">12 записей</span>
              </div>
            </div>
            <div className="shared-space-item">
              <span className="shared-space-icon">📅</span>
              <div>
                <span className="shared-space-label">Календарь</span>
                <span className="shared-space-desc">3 события</span>
              </div>
            </div>
            <div className="shared-space-item">
              <span className="shared-space-icon">🖼️</span>
              <div>
                <span className="shared-space-label">Галерея</span>
                <span className="shared-space-desc">24 фото</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Relationship Progress */}
        <Card variant="glass" className="progress-card">
          <h3 className="progress-title">📈 Прогресс Отношений</h3>
          
          <div className="progress-items">
            <div className="progress-item">
              <div className="progress-header">
                <span>Интимность</span>
                <span>85%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%', background: '#FF4D6D' }} />
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>Общение</span>
                <span>92%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '92%', background: '#5AC8FA' }} />
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>Веселье</span>
                <span>78%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '78%', background: '#FF9500' }} />
              </div>
            </div>
            
            <div className="progress-item">
              <div className="progress-header">
                <span>Доверие</span>
                <span>95%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '95%', background: '#4CD964' }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Invite Button (if single) */}
        {!mockCouple && (
          <Button variant="primary" size="large" fullWidth onClick={handleInvite}>
            💌 Пригласить партнёра
          </Button>
        )}
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Пригласить партнёра"
      >
        {inviteStep === 'method' && (
          <div className="invite-methods">
            <p className="invite-text">Выберите способ приглашения:</p>
            
            <button className="invite-method-btn" onClick={handleSearch}>
              <span className="invite-method-icon">🔍</span>
              <div>
                <span className="invite-method-title">Поиск по username</span>
                <span className="invite-method-desc">Найти партнёра в Telegram</span>
              </div>
            </button>
            
            <button className="invite-method-btn" onClick={handleSendInvite}>
              <span className="invite-method-icon">🔗</span>
              <div>
                <span className="invite-method-title">Ссылка-приглашение</span>
                <span className="invite-method-desc">Отправить ссылку партнёру</span>
              </div>
            </button>
          </div>
        )}

        {inviteStep === 'search' && (
          <div className="invite-search">
            <input
              type="text"
              className="invite-input"
              placeholder="@username"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button 
              variant="primary" 
              fullWidth 
              onClick={handleSendInvite}
              disabled={!searchQuery}
            >
              Найти
            </Button>
          </div>
        )}

        {inviteStep === 'sent' && (
          <div className="invite-sent">
            <div className="invite-sent-icon">✉️</div>
            <h3 className="invite-sent-title">Приглашение отправлено!</h3>
            <p className="invite-sent-text">
              Как только партнёр примет приглашение, вы сможете пользоваться всеми функциями вместе.
            </p>
            <Button 
              variant="primary" 
              fullWidth
              onClick={() => setShowInviteModal(false)}
            >
              Готово
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
};
