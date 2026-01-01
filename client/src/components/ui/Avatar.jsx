import React from 'react';

const Avatar = ({ src, alt, fallback, size = 'md', className = '' }) => {
    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
    };

    return (
        <div className={`relative rounded-full overflow-hidden border border-glass-border shadow-neon ${sizeClasses[size]} ${className}`}>
            {src ? (
                <img
                    src={src}
                    alt={alt || 'User avatar'}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-background/50 backdrop-blur-sm text-primary font-bold tracking-wider">
                    {fallback || 'U'}
                </div>
            )}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_10px_rgba(0,242,234,0.1)]"></div>
        </div>
    );
};

export default Avatar;
