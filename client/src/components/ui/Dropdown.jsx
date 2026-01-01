import React, { useState, useRef, useEffect } from 'react';

const Dropdown = ({ trigger, items, align = 'right', className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const alignmentClasses = align === 'right' ? 'right-0' : 'left-0';

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <div
                className="cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                {trigger}
            </div>

            <div
                className={`absolute ${alignmentClasses} mt-2 w-48 py-2 rounded-xl glass-panel transform transition-all duration-200 origin-top-right z-50 ${isOpen
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                    }`}
            >
                {items.map((item, index) => (
                    <React.Fragment key={index}>
                        {item.type === 'divider' ? (
                            <div className="my-1 border-t border-glass-border opacity-50"></div>
                        ) : (
                            <button
                                onClick={() => {
                                    item.onClick && item.onClick();
                                    setIsOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-primary hover:bg-white/5 transition-colors flex items-center gap-2 ${item.className || ''}`}
                            >
                                {item.icon && <span className="opacity-70">{item.icon}</span>}
                                {item.label}
                            </button>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default Dropdown;
