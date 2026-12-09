import { useState, useEffect, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

const systemThemeQuery = '(prefers-color-scheme: dark)';

export default function Header() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = window.localStorage.getItem('theme');
      return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
    } catch {
      return null;
    }
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(systemThemeQuery).matches);
  const darkMode = theme === null ? systemDark : theme === 'dark';

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(systemThemeQuery);
    const handleChange = (event) => setSystemDark(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  function toggleTheme() {
    const nextTheme = darkMode ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      window.localStorage.setItem('theme', nextTheme);
    } catch {
      // The toggle still works for the current visit when storage is disabled.
    }
  }

  return (
    <header className="flex items-center justify-between px-6 py-4 md:px-10 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50 transition-colors">
      <Link to="/" className="text-xl md:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        WolkerKian
      </Link>

      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} className="text-gray-700" />
          )}
        </button>
      </div>
    </header>
  );
}
