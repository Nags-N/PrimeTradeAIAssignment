import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-2xl font-semibold transition-all duration-500 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-gradient-to-r from-indigo-500 to-primary text-white font-bold tracking-wide hover:shadow-[0_8px_30px_rgba(0,242,234,0.3)] hover:-translate-y-0.5 border border-white/10",
        outline: "bg-transparent border border-glass-border text-text-main hover:border-primary hover:text-primary hover:bg-primary/5",
        ghost: "text-text-muted hover:text-text-main hover:bg-white/10 border border-transparent hover:border-glass-border",
        danger: "bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/50",
        glow: "bg-surface border border-primary text-primary shadow-[0_0_15px_rgba(0,242,234,0.2)] hover:shadow-[0_0_25px_rgba(0,242,234,0.4)] hover:bg-primary hover:text-white",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
