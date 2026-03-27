import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Onboarding } from './pages/Onboarding';
import { Hub } from './pages/Hub';
import { Wheel } from './pages/Wheel';
import { Games } from './pages/Games';
import { Tasks } from './pages/Tasks';
import { History } from './pages/History';
import { Couple } from './pages/Couple';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { PlaceholderPage } from './pages/PlaceholderPage';
import './styles/global.css';
import './styles/components.css';

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    const saved = localStorage.getItem('relationlove_onboarding');
    return saved === 'true';
  });

  const handleOnboardingComplete = () => {
    localStorage.setItem('relationlove_onboarding', 'true');
    setHasCompletedOnboarding(true);
  };

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={
            hasCompletedOnboarding 
              ? <Navigate to="/hub" replace /> 
              : <Onboarding onComplete={handleOnboardingComplete} />
          } 
        />
        <Route path="/hub" element={<Hub />} />
        <Route path="/wheel" element={<Wheel />} />
        <Route path="/games" element={<Games />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/history" element={<History />} />
        <Route path="/couple" element={<Couple />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        
        {/* Placeholder pages */}
        <Route 
          path="/diary" 
          element={
            <PlaceholderPage 
              icon="📔" 
              title="Дневник" 
              description="Записывайте свои мысли и чувства"
            /> 
          } 
        />
        <Route 
          path="/calendar" 
          element={
            <PlaceholderPage 
              icon="📅" 
              title="Календарь" 
              description="Общие события и планы с партнёром"
            /> 
          } 
        />
        <Route 
          path="/store" 
          element={
            <PlaceholderPage 
              icon="🎁" 
              title="Магазин" 
              description="Премиум задания и контент за токены"
            /> 
          } 
        />
        
        {/* 404 */}
        <Route path="*" element={<Navigate to="/hub" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
