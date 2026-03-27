import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useTelegramWebApp } from '../hooks/useTelegramWebApp';
import './Onboarding.css';

interface OnboardingProps {
  onComplete?: () => void;
}

const onboardingSteps = [
  {
    type: 'hero',
    title: 'Возродите отношения за 3 клика',
    subtitle: 'Игры, челленджи и интимность — всё в одном месте',
    icon: '💖',
    cta: 'Начать',
  },
  {
    type: 'value_props',
    title: 'Что вас ждёт',
    items: [
      { icon: '🎯', text: 'Ежедневные челленджи для пар' },
      { icon: '🔥', text: '18+ задания для интимности' },
      { icon: '📅', text: 'Общий календарь и воспоминания' },
      { icon: '🎮', text: 'Весёлые мини-игры вместе' },
    ],
  },
  {
    type: 'emotional_hook',
    title: 'Заставьте партнёра влюбиться снова',
    variants: [
      'Превратите рутину в страсть',
      'Исследуйте друг друга глубже',
      'Создавайте незабываемые моменты',
    ],
    icon: '✨',
  },
  {
    type: 'choice',
    question: 'Чего вы хотите прямо сейчас?',
    options: [
      { value: 'intimacy', label: 'Больше интимности', icon: '🔥' },
      { value: 'fun', label: 'Больше веселья', icon: '🎉' },
      { value: 'communication', label: 'Улучшить общение', icon: '💬' },
      { value: 'fix', label: 'Наладить отношения', icon: '💚' },
    ],
  },
];

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const { haptic } = useTelegramWebApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const handleNext = () => {
    haptic.medium();
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
      navigate('/hub');
    }
  };

  const handleChoice = (value: string) => {
    haptic.success();
    setSelectedChoice(value);
    setTimeout(() => handleNext(), 300);
  };

  const step = onboardingSteps[currentStep];
  const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

  return (
    <div className="onboarding">
      <div className="onboarding-progress">
        <div 
          className="onboarding-progress-bar" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="onboarding-content">
        {step.type === 'hero' && (
          <div className="onboarding-hero animate-fade-in">
            <div className="onboarding-hero-icon animate-float">{step.icon}</div>
            <h1 className="onboarding-title">{step.title}</h1>
            <p className="onboarding-subtitle">{step.subtitle}</p>
          </div>
        )}

        {step.type === 'value_props' && 'items' in step && (
          <div className="onboarding-values animate-fade-in">
            <h1 className="onboarding-title">{step.title}</h1>
            <div className="value-props-grid">
              {step.items.map((item, idx) => (
                <Card key={idx} variant="neumorphic" className="value-prop-card">
                  <span className="value-prop-icon">{item.icon}</span>
                  <span className="value-prop-text">{item.text}</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step.type === 'emotional_hook' && 'variants' in step && (
          <div className="onboarding-emotional animate-fade-in">
            <div className="onboarding-hero-icon animate-liquid">{step.icon}</div>
            <h1 className="onboarding-title emotional-title">{step.title}</h1>
            <div className="emotional-variants">
              {step.variants.map((variant, idx) => (
                <p key={idx} className="emotional-variant">{variant}</p>
              ))}
            </div>
          </div>
        )}

        {step.type === 'choice' && 'options' in step && (
          <div className="onboarding-choice animate-fade-in">
            <h1 className="onboarding-title">{step.question}</h1>
            <div className="choice-options">
              {step.options.map((option) => (
                <button
                  key={option.value}
                  className={`choice-option ${selectedChoice === option.value ? 'selected' : ''}`}
                  onClick={() => handleChoice(option.value)}
                >
                  <span className="choice-option-icon">{option.icon}</span>
                  <span className="choice-option-label">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {step.type !== 'choice' && (
        <div className="onboarding-footer">
          <Button 
            variant="primary" 
            size="large" 
            fullWidth
            onClick={handleNext}
          >
            {currentStep === onboardingSteps.length - 1 ? 'Создать аккаунт' : step.cta || 'Далее'}
          </Button>
        </div>
      )}
    </div>
  );
};
