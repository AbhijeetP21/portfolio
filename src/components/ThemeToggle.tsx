'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';
import { Icon } from './ui/Icon';

const choices = ['system', 'light', 'dark'] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const group = useId();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const choice = (mounted && theme) || 'system';

  return (
    <div className="theme-choice" role="radiogroup" aria-label="Theme" data-theme={choice}>
      {choices.map((value) => {
        const name = value[0].toUpperCase() + value.slice(1);
        return (
          <label key={value} title={name}>
            <input
              type="radio"
              name={group}
              aria-label={name}
              value={value}
              checked={choice === value}
              onChange={() => setTheme(value)}
            />
            {value === 'system' ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="14" rx="2" />
                <path d="M12 18v3m-5 0h10" />
              </svg>
            ) : (
              <Icon name={value === 'dark' ? 'moon' : 'sun'} size={17} />
            )}
          </label>
        );
      })}
    </div>
  );
}
