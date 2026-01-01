import React, { useState } from 'react';
import { Eye, EyeOff, Copy, Check } from 'lucide-react';

const MaskedId = ({ id, className = "" }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [copied, setCopied] = useState(false);

    if (!id) return null;

    const maskedId = `${id.substring(0, 4)}••••${id.substring(id.length - 4)}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(id);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className={`flex items-center gap-2 font-mono text-sm ${className}`}>
            <span className="text-text-muted">
                {isVisible ? id : maskedId}
            </span>

            <div className="flex items-center gap-1.5 ml-2">
                <button
                    onClick={() => setIsVisible(!isVisible)}
                    className="p-1 rounded-md hover:bg-white/10 text-text-muted hover:text-text-main transition-colors"
                    title={isVisible ? "Hide ID" : "Show ID"}
                >
                    {isVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>

                <button
                    onClick={handleCopy}
                    className="p-1 rounded-md hover:bg-white/10 text-text-muted hover:text-text-main transition-colors"
                    title="Copy ID"
                >
                    {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                </button>
            </div>
        </div>
    );
};

export default MaskedId;
