import React from 'react';
import './Icon.css';

interface IconProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
  onClick?: () => void;
}

export const Icon: React.FC<IconProps> = ({
  name,
  size = 'medium',
  className = '',
  onClick,
}) => {
  const classes = `icon icon-${size} ${onClick ? 'icon-interactive' : ''} ${className}`.trim();

  return (
    <span 
      className={classes}
      onClick={onClick}
    >
      {name}
    </span>
  );
};

// Icon mappings for common icons
export const Icons = {
  home: '🏠',
  profile: '👤',
  settings: '⚙️',
  heart: '❤️',
  fire: '🔥',
  star: '⭐',
  gift: '🎁',
  calendar: '📅',
  chat: '💬',
  game: '🎮',
  wheel: '🎡',
  diary: '📔',
  couple: '💑',
  back: '←',
  close: '✕',
  check: '✓',
  plus: '+',
  menu: '☰',
  notification: '🔔',
  search: '🔍',
  send: '➤',
  like: '👍',
  love: '💖',
  kiss: '💋',
  hug: '🤗',
};
