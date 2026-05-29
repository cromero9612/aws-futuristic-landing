import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Page } from '../types';

interface NavigationContextValue {
  currentPage: Page;
  navigate: (page: Page) => void;
  goBack: () => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<Page[]>([{ type: 'landing' }]);

  const currentPage = history[history.length - 1];

  function navigate(page: Page) {
    setHistory(prev => [...prev, page]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goBack() {
    setHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <NavigationContext.Provider value={{ currentPage, navigate, goBack }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNavigation must be used inside NavigationProvider');
  return ctx;
}
