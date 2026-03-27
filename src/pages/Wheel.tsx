import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import { mockCouple } from '../data/mockData';
import './Wheel.css';

const SLOT_ITEMS = {
  date: ['Сегодня', 'Завтра', 'В выходные', 'В пятницу', 'В среду'],
  time: ['Утром', 'Днём', 'Вечером', 'Перед сном', 'В обед'],
  location: ['В спальне', 'На кухне', 'В ванной', 'На диване', 'У окна'],
  task: ['Массаж', 'Поцелуй', 'Признание', 'Танец', 'Игра'],
  punishment: ['Доп. задание', 'Ограничение', 'Штраф', 'Испытание'],
  reward: ['50 токенов', '100 токенов', 'Бонус', 'Подарок', 'Поцелуй'],
};

const TASKS_DB = {
  'Массаж': 'Сделайте партнёру 15-минутный расслабляющий массаж',
  'Поцелуй': 'Поцелуйте партнёра 10 раз в разные места',
  'Признание': 'Расскажите о своей самой сокровенной фантазии',
  'Танец': 'Исполните приватный танец для партнёра',
  'Игра': 'Сыграйте в игру "Правда или действие"',
};

interface WheelResult {
  date: string;
  time: string;
  location: string;
  task: string;
  punishment: string;
  reward: string;
  assignedTo: 'partnerA' | 'partnerB' | 'both';
}

interface HistoryItem extends WheelResult {
  id: string;
  createdAt: Date;
  status: 'pending' | 'completed' | 'punished';
}

export const Wheel: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<WheelResult | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [assignedTo, setAssignedTo] = useState<'partnerA' | 'partnerB' | 'both'>('partnerA');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [slots, setSlots] = useState({
    date: 0,
    time: 0,
    location: 0,
    task: 0,
    punishment: 0,
    reward: 0,
  });

  // Auto-assign partner by turn
  useEffect(() => {
    const lastTask = history[0];
    if (lastTask?.assignedTo === 'partnerA') {
      setAssignedTo('partnerB');
    } else if (lastTask?.assignedTo === 'partnerB') {
      setAssignedTo('partnerA');
    } else {
      setAssignedTo('partnerA');
    }
  }, [history]);

  const spin = () => {
    if (isSpinning) return;
    
    haptic.medium();
    setIsSpinning(true);
    setResult(null);
    
    let spins = 0;
    const maxSpins = 25;
    const interval = setInterval(() => {
      haptic.selection();
      setSlots({
        date: Math.floor(Math.random() * SLOT_ITEMS.date.length),
        time: Math.floor(Math.random() * SLOT_ITEMS.time.length),
        location: Math.floor(Math.random() * SLOT_ITEMS.location.length),
        task: Math.floor(Math.random() * SLOT_ITEMS.task.length),
        punishment: Math.floor(Math.random() * SLOT_ITEMS.punishment.length),
        reward: Math.floor(Math.random() * SLOT_ITEMS.reward.length),
      });
      
      spins++;
      if (spins >= maxSpins) {
        clearInterval(interval);
        const wheelResult: WheelResult = {
          date: SLOT_ITEMS.date[slots.date],
          time: SLOT_ITEMS.time[slots.time],
          location: SLOT_ITEMS.location[slots.location],
          task: SLOT_ITEMS.task[slots.task],
          punishment: SLOT_ITEMS.punishment[slots.punishment],
          reward: SLOT_ITEMS.reward[slots.reward],
          assignedTo,
        };
        setResult(wheelResult);
        setIsSpinning(false);
        haptic.success();
        setShowModal(true);
      }
    }, 80);
  };

  const handleAccept = () => {
    if (result) {
      const newItem: HistoryItem = {
        ...result,
        id: `task_${Date.now()}`,
        createdAt: new Date(),
        status: 'pending',
      };
      setHistory(prev => [newItem, ...prev]);
      haptic.success();
      setShowModal(false);
    }
  };

  const handleReject = () => {
    if (result) {
      const newItem: HistoryItem = {
        ...result,
        id: `task_${Date.now()}`,
        createdAt: new Date(),
        status: 'punished',
      };
      setHistory(prev => [newItem, ...prev]);
      haptic.error();
      setShowModal(false);
    }
  };

  const handleComplete = (id: string) => {
    haptic.success();
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, status: 'completed' } : item
    ));
  };

  const handlePunish = (id: string) => {
    haptic.warning();
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, status: 'punished' } : item
    ));
  };

  const getPartnerIcon = (partner: 'partnerA' | 'partnerB' | 'both') => {
    switch (partner) {
      case 'partnerA': return '👨';
      case 'partnerB': return '👩';
      case 'both': return '💑';
    }
  };

  const getPartnerName = (partner: 'partnerA' | 'partnerB' | 'both') => {
    switch (partner) {
      case 'partnerA': return mockCouple.partnerA.firstName;
      case 'partnerB': return mockCouple.partnerB.firstName;
      case 'both': return 'Обоим';
    }
  };

  return (
    <div className="wheel">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <header className="wheel-header">
        <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <h1 className="wheel-title">🎡 Колесо</h1>
        <div className="wheel-header-spacer" />
      </header>

      <div className="wheel-content">
        {/* Partner Selection */}
        <Card variant="neumorphic" className="partner-selector">
          <span className="selector-label">Кому задание:</span>
          <div className="selector-buttons">
            <button
              className={`selector-btn ${assignedTo === 'partnerA' ? 'active' : ''}`}
              onClick={() => setAssignedTo('partnerA')}
            >
              <span className="selector-icon">👨</span>
              <span className="selector-name">{mockCouple.partnerA.firstName}</span>
            </button>
            <button
              className={`selector-btn ${assignedTo === 'both' ? 'active' : ''}`}
              onClick={() => setAssignedTo('both')}
            >
              <span className="selector-icon">💑</span>
              <span className="selector-name">Вместе</span>
            </button>
            <button
              className={`selector-btn ${assignedTo === 'partnerB' ? 'active' : ''}`}
              onClick={() => setAssignedTo('partnerB')}
            >
              <span className="selector-icon">👩</span>
              <span className="selector-name">{mockCouple.partnerB.firstName}</span>
            </button>
          </div>
        </Card>

        {/* Slot Machine */}
        <Card variant="neumorphic" className="slot-machine">
          <div className="slot-grid">
            <div className="slot-column">
              <span className="slot-label">📅 Дата</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.date.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="slot-column">
              <span className="slot-label">⏰ Время</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.time.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="slot-column">
              <span className="slot-label">📍 Место</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.location.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="slot-column">
              <span className="slot-label">💝 Задание</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.task.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="slot-column">
              <span className="slot-label">⚠️ Наказание</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.punishment.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="slot-column">
              <span className="slot-label">🎁 Награда</span>
              <div className={`slot-window ${isSpinning ? 'spinning' : ''}`}>
                <div className="slot-items">
                  {SLOT_ITEMS.reward.map((item, idx) => (
                    <div key={idx} className="slot-item">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Spin Button */}
        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={spin}
          disabled={isSpinning}
          className="spin-button"
        >
          {isSpinning ? '🎲 Крутим...' : '🎯 Крутить колесо'}
        </Button>

        {/* History Preview */}
        <Card variant="glass" className="history-preview" onClick={() => setShowHistory(true)}>
          <div className="history-preview-header">
            <span className="history-icon">📜</span>
            <span className="history-label">История заданий</span>
          </div>
          <div className="history-preview-count">
            {history.filter(h => h.status === 'pending').length} активных
          </div>
        </Card>
      </div>

      {/* Task Result Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        showClose={false}
      >
        {result && (
          <div className="task-result-modal">
            <div className="result-header">
              <span className="result-partner">
                {getPartnerIcon(result.assignedTo)} {getPartnerName(result.assignedTo)}
              </span>
            </div>
            
            <div className="result-grid">
              <div className="result-item">
                <span className="result-item-label">Дата</span>
                <span className="result-item-value">{result.date}</span>
              </div>
              <div className="result-item">
                <span className="result-item-label">Время</span>
                <span className="result-item-value">{result.time}</span>
              </div>
              <div className="result-item">
                <span className="result-item-label">Место</span>
                <span className="result-item-value">{result.location}</span>
              </div>
              <div className="result-item task-item">
                <span className="result-item-label">Задание</span>
                <span className="result-item-value">{result.task}</span>
                <span className="result-item-desc">{TASKS_DB[result.task as keyof typeof TASKS_DB]}</span>
              </div>
              <div className="result-item punishment-item">
                <span className="result-item-label">Наказание</span>
                <span className="result-item-value">{result.punishment}</span>
              </div>
              <div className="result-item reward-item">
                <span className="result-item-label">Награда</span>
                <span className="result-item-value">{result.reward}</span>
              </div>
            </div>
            
            <div className="result-actions">
              <Button variant="secondary" fullWidth onClick={handleReject}>
                ❌ Отклонить
              </Button>
              <Button variant="primary" fullWidth onClick={handleAccept}>
                ✅ Принять
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        title="📜 История заданий"
      >
        <div className="history-list">
          {history.length === 0 ? (
            <p className="history-empty">История пуста</p>
          ) : (
            history.map(item => (
              <div key={item.id} className={`history-item status-${item.status}`}>
                <div className="history-item-header">
                  <span className="history-item-task">{item.task}</span>
                  <span className={`history-item-status status-${item.status}`}>
                    {item.status === 'pending' && '⏳'}
                    {item.status === 'completed' && '✅'}
                    {item.status === 'punished' && '⚠️'}
                  </span>
                </div>
                <div className="history-item-details">
                  <span>{item.date}, {item.time}</span>
                  <span>{item.location}</span>
                </div>
                {item.status === 'pending' && (
                  <div className="history-item-actions">
                    <Button size="small" onClick={() => handleComplete(item.id)}>✓</Button>
                    <Button size="small" variant="secondary" onClick={() => handlePunish(item.id)}>✕</Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </Modal>
    </div>
  );
};
