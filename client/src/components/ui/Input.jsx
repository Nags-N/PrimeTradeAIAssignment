import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">{label}</label>}
            <input
                className={`w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(79,70,229,0.1)] transition-all duration-500 placeholder-text-muted/50 backdrop-blur-sm ${error ? 'border-red-500/50 focus:border-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
        </div>
    );
};

export default Input;
