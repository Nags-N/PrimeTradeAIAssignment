import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = ({ className = '' }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className={`relative w-14 h-8 rounded-full bg-surface-alt border border-glass-border p-1 transition-all duration-500 hover:border-primary/50 group overflow-hidden ${className}`}
            aria-label="Toggle theme"
        >
            {/* Background Glow */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${theme === 'light' ? 'bg-primary/5 opacity-100' : 'bg-transparent opacity-0'}`} />

            {/* Slider Handle */}
            <div className={`
                relative z-10 w-6 h-6 rounded-full shadow-lg transition-all duration-500 ease-out flex items-center justify-center
                ${theme === 'dark'
                    ? 'translate-x-0 bg-surface'
                    : 'translate-x-6 bg-primary shadow-[0_0_15px_rgba(79,70,229,0.4)]'}
            `}>
                {theme === 'dark' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    </svg>
                )}
            </div>
        </button>
    );
};

export default ThemeToggle;
