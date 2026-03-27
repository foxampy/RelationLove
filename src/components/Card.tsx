import React from 'react';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'glass' | 'neumorphic' | 'plain';
  onClick?: () => void;
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'glass',
  onClick,
  interactive = false,
}) => {
  const classes = `card card-${variant} ${interactive ? 'card-interactive' : ''} ${className}`.trim();

  return (
    <div 
      className={classes}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
