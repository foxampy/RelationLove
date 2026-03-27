import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { BurgerButton, BurgerMenu } from '../components/BurgerMenu';
import './PlaceholderPage.css';

interface PlaceholderPageProps {
  icon: string;
  title: string;
  description: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  icon,
  title,
  description,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="placeholder-page">
      <BurgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <div className="placeholder-header">
        <BurgerButton isOpen={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        <h1 className="placeholder-title">{title}</h1>
        <div className="placeholder-spacer" />
      </div>
      
      <div className="placeholder-content">
        <div className="placeholder-icon">{icon}</div>
        <p className="placeholder-description">{description}</p>
        
        <Card variant="glass" className="placeholder-card">
          <p className="placeholder-text">
            🚧 Эта страница в разработке
          </p>
          <p className="placeholder-subtext">
            Функционал будет добавлен в следующей версии приложения
          </p>
        </Card>
        
        <Button variant="primary" size="large" fullWidth onClick={() => window.history.back()}>
          ← Назад
        </Button>
      </div>
    </div>
  );
};
