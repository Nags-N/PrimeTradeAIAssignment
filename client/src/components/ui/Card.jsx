import React from 'react';

const Card = ({ children, className = '', hover = false }) => {
    return (
        <div className={`glass-panel rounded-2xl p-6 ${hover ? 'hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,242,234,0.15)] transition-all duration-300' : ''} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
