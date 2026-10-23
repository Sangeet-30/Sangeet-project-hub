import React from 'react';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span className="theme-toggle-icon-wrap">
        {isDark ? (
          <Sun className="theme-icon sun-icon" size={18} />
        ) : (
          <Moon className="theme-icon moon-icon" size={18} />
        )}
      </span>
    </button>
  );
}

