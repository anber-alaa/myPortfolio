import React from 'react';

export default function ThemeToggle({ dark, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 p-2 rounded-full hover:scale-110 transition-transform"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {dark ? (
        <i className="fa-regular fa-sun"></i>
      ) : (
        <i className="fa-regular fa-moon"></i>
      )}
    </button>
  );
}