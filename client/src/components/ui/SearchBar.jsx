import React, { useState } from 'react';
import { useSearch } from '../../context/SearchContext';

const SearchBar = ({ placeholder = "Search protocol..." }) => {
    const [isFocused, setIsFocused] = useState(false);
    const { searchQuery, setSearchQuery } = useSearch();

    return (
        <div className={`relative flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 w-full md:w-80 group ${isFocused ? 'bg-primary/10 border-primary/50 shadow-[0_0_20px_rgba(0,242,234,0.1)]' : 'bg-surface/50 border-glass-border'
            } border`}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18" height="18"
                viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className={`transition-colors duration-300 ${isFocused ? 'text-primary' : 'text-slate-400'}`}
            >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={placeholder}
                className="flex-1 bg-transparent border-none outline-none text-sm text-text-main placeholder-text-text-muted"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
            <div className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-text-muted font-mono">
                <span className="text-xs">⌘</span>K
            </div>
        </div>
    );
};

export default SearchBar;
