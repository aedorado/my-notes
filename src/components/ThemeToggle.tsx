'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Coffee, Check, ChevronDown } from 'lucide-react';
import { useTheme, Theme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'switch' | 'compact' | 'segmented';
  className?: string;
}

export default function ThemeToggle({ variant = 'switch', className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const toggleDarkLight = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const themes: { id: Theme; label: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'light',
      label: 'Light Mode',
      desc: 'Clean warm ivory paper',
      icon: <Sun className="w-4 h-4 text-amber-500 shrink-0" />,
    },
    {
      id: 'dark',
      label: 'Dark Mode',
      desc: 'Eye-comfort slate charcoal',
      icon: <Moon className="w-4 h-4 text-indigo-400 shrink-0" />,
    },
    {
      id: 'sepia',
      label: 'Warm Sepia',
      desc: 'Golden-hour soft paper',
      icon: <Coffee className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />,
    },
  ];

  if (variant === 'segmented') {
    return (
      <div className={`inline-flex items-center p-1 rounded-xl bg-stone-100 dark:bg-stone-850 border border-stone-200 dark:border-stone-700/80 ${className}`}>
        {themes.map((t) => {
          const isActive = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-2xs border border-stone-200/50 dark:border-stone-700'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
              title={`${t.label}: ${t.desc}`}
            >
              {t.icon}
              <span>{t.id === 'sepia' ? 'Sepia' : t.id === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`relative flex items-center gap-1.5 ${className}`} ref={dropdownRef}>
      {/* 1-Click Visual Toggle Switch */}
      <button
        type="button"
        onClick={toggleDarkLight}
        role="switch"
        aria-checked={theme === 'dark'}
        className={`relative inline-flex items-center h-7 w-13 rounded-full transition-colors cursor-pointer border shadow-inner shrink-0 ${
          theme === 'dark'
            ? 'bg-indigo-950/80 border-indigo-700/60'
            : theme === 'sepia'
            ? 'bg-amber-100 border-amber-300'
            : 'bg-stone-200 border-stone-300'
        }`}
        title={`Click to switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        aria-label={`Current: ${theme} mode. Click to toggle between Light and Dark.`}
      >
        <span className="sr-only">Toggle between Light and Dark mode</span>
        
        {/* Sun Icon on left */}
        <span className="absolute left-1.5 flex items-center justify-center pointer-events-none">
          <Sun className={`w-3.5 h-3.5 text-amber-500 transition-opacity ${theme === 'light' ? 'opacity-100' : 'opacity-30'}`} />
        </span>
        
        {/* Moon Icon on right */}
        <span className="absolute right-1.5 flex items-center justify-center pointer-events-none">
          <Moon className={`w-3.5 h-3.5 text-indigo-400 transition-opacity ${theme === 'dark' ? 'opacity-100' : 'opacity-30'}`} />
        </span>

        {/* Sliding Thumb */}
        <span
          className={`inline-block w-5.5 h-5.5 rounded-full bg-white dark:bg-stone-900 shadow-md border border-stone-200/80 dark:border-stone-700 transform transition-transform duration-200 ease-in-out flex items-center justify-center ${
            theme === 'dark'
              ? 'translate-x-6.5'
              : theme === 'sepia'
              ? 'translate-x-3.5'
              : 'translate-x-0.5'
          }`}
        >
          {theme === 'dark' ? (
            <Moon className="w-3 h-3 text-indigo-400" />
          ) : theme === 'sepia' ? (
            <Coffee className="w-3 h-3 text-amber-700" />
          ) : (
            <Sun className="w-3 h-3 text-amber-500" />
          )}
        </span>
      </button>

      {/* Mode pill & More themes trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-semibold text-stone-700 dark:text-stone-300 bg-stone-100/90 dark:bg-stone-800/90 hover:bg-stone-200/80 dark:hover:bg-stone-700 border border-stone-200/80 dark:border-stone-700/80 transition cursor-pointer"
        title="Theme options (Light, Dark, Sepia)"
        aria-expanded={isOpen}
      >
        <span className="capitalize text-[11px]">
          {theme === 'dark' ? 'Dark' : theme === 'sepia' ? 'Sepia' : 'Light'}
        </span>
        <ChevronDown className="w-3 h-3 text-stone-400 dark:text-stone-500" />
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-52 p-1.5 rounded-2xl bg-white dark:bg-stone-850 border border-stone-200 dark:border-stone-700 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-100">
          <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
            Reading Mode
          </div>
          {themes.map((t) => {
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTheme(t.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-xs font-medium transition cursor-pointer text-left ${
                  isSelected
                    ? 'bg-amber-500/10 text-amber-800 dark:text-amber-400 font-semibold'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/80'
                }`}
              >
                <div className="flex items-center gap-2">
                  {t.icon}
                  <div>
                    <div className="leading-tight">{t.label}</div>
                    <div className="text-[10px] text-stone-400 dark:text-stone-500 leading-tight">
                      {t.desc}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
