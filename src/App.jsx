import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectGrid from './components/ProjectGrid';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { useTheme } from './hooks/useTheme';
import { useInstallPrompt } from './hooks/useInstallPrompt';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const installState = useInstallPrompt();
  const [toasts, setToasts] = useState([]);

  // Toast dispatcher
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        installState={installState}
        onShowToast={showToast}
      />

      {/* Main Sections */}
      <main className="main-content">
        <Hero />
        <About />
        <ProjectGrid onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer
        installState={installState}
        onShowToast={showToast}
      />

      {/* Accessible Notifications / Toast */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

