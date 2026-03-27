import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './Games.css';

const GAMES = [
  {
    id: 'wheel',
    icon: '🎡',
    title: 'Колесо Фортуны',
    description: 'Испытайте удачу и получите задание',
    path: '/wheel',
    color: '#FF4D6D',
  },
  {
    id: 'truth',
    icon: '🎭',
    title: 'Правда или Действие',
    description: 'Классическая игра для пар',
    path: '/games/truth',
    color: '#FF2E63',
  },
  {
    id: 'quiz',
    icon: '❓',
    title: 'Викторина для пар',
    description: 'Проверьте, насколько хорошо вы знаете друг друга',
    path: '/games/quiz',
    color: '#5AC8FA',
  },
  {
    id: 'reaction',
    icon: '⚡',
    title: 'Игра на реакцию',
    description: 'Кто быстрее нажмёт?',
    path: '/games/reaction',
    color: '#FFD54F',
  },
  {
    id: 'cards',
    icon: '🃏',
    title: 'Карты желаний',
    description: 'Вытяните карту и исполните желание',
    path: '/games/cards',
    color: '#4CD964',
  },
  {
    id: 'dice',
    icon: '🎲',
    title: 'Кости желаний',
    description: 'Бросьте кости и выполните комбинацию',
    path: '/games/dice',
    color: '#FF8FA3',
  },
];

export const Games: React.FC = () => {
  const navigate = useNavigate();
  const { haptic } = useTelegramWebApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleGameClick = (game: typeof GAMES[0]) => {
    if (game.id === 'wheel') {
      haptic.medium();
      navigate(game.path);
    } else {
      haptic.light();
      // Placeholder for other games
    }
  };

  return (
    <div className="games">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <header className="games-header">
        <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <h1 className="games-title">🎮 Игры</h1>
        <div className="games-header-spacer" />
      </header>

      <div className="games-content">
        <Card variant="glass" className="games-intro">
          <p className="games-intro-text">
            Выберите игру для вас и партнёра. Выполняйте задания вместе и получайте токены!
          </p>
        </Card>

        <div className="games-grid">
          {GAMES.map(game => (
            <Card
              key={game.id}
              variant="neumorphic"
              className="game-card"
              onClick={() => handleGameClick(game)}
            >
              <div 
                className="game-icon-wrapper"
                style={{ 
                  background: `rgba(${hexToRgb(game.color)}, 0.15)`,
                  borderColor: `${game.color}40`
                }}
              >
                <span className="game-icon">{game.icon}</span>
              </div>
              <h3 className="game-title">{game.title}</h3>
              <p className="game-description">{game.description}</p>
            </Card>
          ))}
        </div>

        <Card variant="glass" className="games-tokens">
          <h3 className="games-tokens-title">🪙 Токены за игры</h3>
          <div className="tokens-grid">
            <div className="token-item">
              <span>Колесо</span>
              <span className="token-value">50-100</span>
            </div>
            <div className="token-item">
              <span>Викторина</span>
              <span className="token-value">200</span>
            </div>
            <div className="token-item">
              <span>Реакция</span>
              <span className="token-value">150</span>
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
