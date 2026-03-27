import { useEffect, useState } from 'react';

declare global {
  interface Window {
    Telegram: {
      WebApp: {
        initData: string;
        initDataUnsafe: {
          user?: {
            id: number;
            first_name: string;
            last_name?: string;
            username?: string;
            photo_url?: string;
          };
        };
        ready: () => void;
        expand: () => void;
        close: () => void;
        HapticFeedback: {
          impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
          notificationOccurred: (type: 'success' | 'warning' | 'error') => void;
          selectionChanged: () => void;
        };
        themeParams: {
          bg_color?: string;
          text_color?: string;
          hint_color?: string;
          button_color?: string;
          button_text_color?: string;
        };
        colorScheme: 'light' | 'dark';
        viewportHeight: number;
        isExpanded: boolean;
      };
    };
  }
}

export function useTelegramWebApp() {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<{
    id: number;
    firstName: string;
    lastName?: string;
    username?: string;
    photoUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      
      // Tell Telegram the app is ready
      tg.ready();
      
      // Expand to full height
      tg.expand();
      
      // Get user data from initData
      if (tg.initDataUnsafe?.user) {
        setUser({
          id: tg.initDataUnsafe.user.id,
          firstName: tg.initDataUnsafe.user.first_name,
          lastName: tg.initDataUnsafe.user.last_name,
          username: tg.initDataUnsafe.user.username,
          photoUrl: tg.initDataUnsafe.user.photo_url,
        });
      }
      
      setIsReady(true);
    } else {
      // For development without Telegram
      console.log('Telegram WebApp not available, using mock data');
      setIsReady(true);
    }
  }, []);

  const haptic = {
    light: () => window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('light'),
    medium: () => window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('medium'),
    heavy: () => window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('heavy'),
    success: () => window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred('success'),
    warning: () => window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred('warning'),
    error: () => window.Telegram?.WebApp?.HapticFeedback?.notificationOccurred('error'),
    selection: () => window.Telegram?.WebApp?.HapticFeedback?.selectionChanged(),
  };

  return {
    isReady,
    user,
    haptic,
    isTelegram: !!window.Telegram?.WebApp,
    theme: window.Telegram?.WebApp?.themeParams,
    colorScheme: window.Telegram?.WebApp?.colorScheme || 'dark',
  };
}
