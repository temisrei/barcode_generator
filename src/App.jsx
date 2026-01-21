import React, { useState, useEffect } from 'react';
import InputForm from './components/InputForm';
import BarcodeCard from './components/BarcodeCard';
import ErrorMessage from './components/ErrorMessage';
import { Sun, Moon, Monitor } from 'lucide-react';

function App() {
  const [inputValue, setInputValue] = useState('123456789');
  const [format, setFormat] = useState('CODE39');
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'system';
  });

  useEffect(() => {
    const root = window.document.documentElement;

    const applyTheme = (currentTheme) => {
      const isDark = currentTheme === 'dark' || (currentTheme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      }
    };


    applyTheme(theme);
    localStorage.setItem('theme', theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  useEffect(() => {
    validate(inputValue, format);
  }, [inputValue, format]);

  const validate = (value, currentFormat) => {
    if (!value) {
      setError(null); // Just hide everything if empty
      return;
    }

    if (currentFormat === 'EAN13') {
      if (!/^\d{12,13}$/.test(value)) {
        setError('EAN-13 requires 12 or 13 numeric digits.');
        return;
      }
    }

    if (currentFormat === 'UPC') {
      if (!/^\d{11,12}$/.test(value)) {
        setError('UPC requires 11 or 12 numeric digits.');
        return;
      }
    }

    if (currentFormat === 'CODE39') {
      // Code 39 supports: A-Z, 0-9, SPACE, -, ., $, /, +, %
      if (!/^[0-9A-Z\-\.\$\/\+\%\s]+$/.test(value)) {
        setError('CODE39 contains unsupported characters.');
        return;
      }
    }

    // Basic validity check for the specific format library
    // JsBarcode sometimes throws or silently fails for length issues in EAN/UPC or specific char rules
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-200 flex items-center justify-center p-6 transition-colors duration-500">
      <div className="w-full max-w-xl">
        {/* Theme Toggle */}
        <div className="flex justify-end mb-8">
          <div className="flex items-center gap-1 p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-full backdrop-blur-sm">
            {[
              { id: 'light', icon: Sun },
              { id: 'system', icon: Monitor },
              { id: 'dark', icon: Moon },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTheme(id)}
                className={`p-1.5 rounded-full transition-all duration-200 ${
                  theme === id
                    ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">CleanBar</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Minimalist Barcode Generator</p>
        </header>

        {/* Main Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 md:p-12 transition-all duration-500">
          <InputForm
            value={inputValue}
            setValue={setInputValue}
            format={format}
            setFormat={setFormat}
          />

          <ErrorMessage message={error} />

          <div className="mt-12 pt-12 border-t border-slate-50 dark:border-slate-800">
            <BarcodeCard
              value={inputValue}
              format={format}
              isValid={!error && inputValue.length > 0}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-400 dark:text-slate-600 text-xs">
          Built with React & Tailwind CSS
        </footer>
      </div>
    </div>
  );

}

export default App;
