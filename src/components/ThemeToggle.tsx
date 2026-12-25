'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Icon } from './ui/Icon';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // The server cannot read a returning visitor's saved preference.
  const choice = (mounted && theme) || 'system';

  return (
    <label className="theme-choice">
      {choice === 'system' ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M12 18v3m-5 0h10" />
        </svg>
      ) : (
        <Icon name={choice === 'dark' ? 'moon' : 'sun'} size={18} />
      )}
      <select aria-label="Theme" value={choice} onChange={(event) => setTheme(event.target.value)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </label>
  );
}
