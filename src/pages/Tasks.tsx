import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './Tasks.css';

type TaskCategory = 'intimate' | 'social' | 'development' | 'romantic';

interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  tokens: number;
  completed: boolean;
}

const TASKS_DB: Task[] = [
  // Intimate tasks
  {
    id: 'i1',
    title: 'Сенсорная игра',
    description: 'Используйте перо, лёд и масло для исследования тела партнёра',
    category: 'intimate',
    tokens: 100,
    completed: false,
  },
  {
    id: 'i2',
    title: 'Ролевая игра',
    description: 'Придумайте сценарий и сыграйте новые роли',
    category: 'intimate',
    tokens: 150,
    completed: false,
  },
  {
    id: 'i3',
    title: 'Тантрический массаж',
    description: 'Изучите основы тантрического массажа и примените на практике',
    category: 'intimate',
    tokens: 200,
    completed: false,
  },
  // Social tasks
  {
    id: 's1',
    title: 'Пригласи друзей',
    description: 'Пригласите друзей попробовать RelationLove',
    category: 'social',
    tokens: 300,
    completed: false,
  },
  {
    id: 's2',
    title: 'Поделись в соцсетях',
    description: 'Сделайте пост о приложении в любой соцсети',
    category: 'social',
    tokens: 250,
    completed: false,
  },
  {
    id: 's3',
    title: 'Оставь отзыв',
    description: 'Напишите честный отзыв о приложении',
    category: 'social',
    tokens: 200,
    completed: false,
  },
  // Development tasks
  {
    id: 'd1',
    title: 'Предложи функцию',
    description: 'Предложите новую функцию для приложения',
    category: 'development',
    tokens: 400,
    completed: false,
  },
  {
    id: 'd2',
    title: 'Найди баг',
    description: 'Сообщите об ошибке в приложении',
    category: 'development',
    tokens: 150,
    completed: false,
  },
  // Romantic tasks
  {
    id: 'r1',
    title: 'Романтический ужин',
    description: 'Приготовьте ужин при свечах вместе',
    category: 'romantic',
    tokens: 120,
    completed: false,
  },
  {
    id: 'r2',
    title: 'Любовное письмо',
    description: 'Напишите письмо с признаниями партнёру',
    category: 'romantic',
    tokens: 80,
    completed: false,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'Все', icon: '📋' },
  { id: 'intimate', label: 'Интимные', icon: '🔥' },
  { id: 'romantic', label: 'Романтика', icon: '💖' },
  { id: 'social', label: 'Социальные', icon: '🌐' },
  { id: 'development', label: 'Развитие', icon: '🚀' },
];

export const Tasks: React.FC = () => {
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [tasks, setTasks] = useState<Task[]>(TASKS_DB);
  const [tokenBalance, setTokenBalance] = useState(1250);

  const filteredTasks = selectedCategory === 'all' 
    ? tasks 
    : tasks.filter(t => t.category === selectedCategory);

  const handleTaskClick = (task: Task) => {
    haptic.medium();
    setSelectedTask(task);
  };

  const handleCompleteTask = () => {
    if (selectedTask) {
      haptic.success();
      setTasks(prev => prev.map(t => 
        t.id === selectedTask.id ? { ...t, completed: true } : t
      ));
      setTokenBalance(prev => prev + selectedTask.tokens);
      setSelectedTask(null);
    }
  };

  const handleShare = () => {
    haptic.medium();
    // In real app: share functionality
    if (selectedTask) {
      setTasks(prev => prev.map(t => 
        t.id === selectedTask.id ? { ...t, completed: true } : t
      ));
      setTokenBalance(prev => prev + selectedTask.tokens);
      setSelectedTask(null);
    }
  };

  const getCategoryColor = (category: TaskCategory) => {
    switch (category) {
      case 'intimate': return '#FF2E63';
      case 'romantic': return '#FF4D6D';
      case 'social': return '#5AC8FA';
      case 'development': return '#4CD964';
    }
  };

  return (
    <div className="tasks">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <header className="tasks-header">
        <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <h1 className="tasks-title">📋 Задания</h1>
        <div className="tasks-tokens">
          <span className="token-icon">🪙</span>
          <span className="token-count">{tokenBalance}</span>
        </div>
      </header>

      <div className="tasks-content">
        {/* Category Filter */}
        <div className="tasks-categories">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                haptic.light();
                setSelectedCategory(cat.id);
              }}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-label">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Tasks Grid */}
        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <Card
              key={task.id}
              variant="neumorphic"
              className={`task-card ${task.completed ? 'completed' : ''}`}
              onClick={() => !task.completed && handleTaskClick(task)}
            >
              <div className="task-card-header">
                <span className="task-category-icon" style={{ color: getCategoryColor(task.category) }}>
                  {task.category === 'intimate' && '🔥'}
                  {task.category === 'romantic' && '💖'}
                  {task.category === 'social' && '🌐'}
                  {task.category === 'development' && '🚀'}
                </span>
                <span className="task-tokens">+{task.tokens} 🪙</span>
              </div>
              <h3 className="task-card-title">{task.title}</h3>
              <p className="task-card-desc">{task.description}</p>
              {task.completed && <span className="task-completed-badge">✓</span>}
            </Card>
          ))}
        </div>

        {/* Token Info */}
        <Card variant="glass" className="token-info">
          <h3 className="token-info-title">💰 Как заработать токены?</h3>
          <ul className="token-info-list">
            <li>Выполняйте задания — от 80 до 400 токенов</li>
            <li>Приглашайте друзей — 300 токенов</li>
            <li>Предлагайте функции — 400 токенов</li>
            <li>Тратьте на подписку и премиум контент</li>
          </ul>
        </Card>
      </div>

      {/* Task Detail Modal */}
      <Modal
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        title={selectedTask?.title}
      >
        {selectedTask && (
          <div className="task-detail-modal">
            <div className="task-detail-category">
              <span className="category-dot" style={{ background: getCategoryColor(selectedTask.category) }} />
              <span>
                {selectedTask.category === 'intimate' && 'Интимное задание'}
                {selectedTask.category === 'romantic' && 'Романтическое задание'}
                {selectedTask.category === 'social' && 'Социальное задание'}
                {selectedTask.category === 'development' && 'Задание на развитие'}
              </span>
            </div>
            
            <p className="task-detail-description">{selectedTask.description}</p>
            
            <div className="task-detail-reward">
              <span className="reward-icon">🪙</span>
              <span className="reward-amount">+{selectedTask.tokens} токенов</span>
            </div>

            {selectedTask.category === 'social' ? (
              <Button variant="primary" fullWidth onClick={handleShare}>
                📤 Поделиться и получить токены
              </Button>
            ) : (
              <Button variant="primary" fullWidth onClick={handleCompleteTask}>
                ✅ Выполнено
              </Button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
