import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import Dropdown from './Dropdown';

const languages = [
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
    { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
];

const LanguageSelector = () => {
    const { language, setLanguage } = useLanguage();
    const selectedLang = languages.find(l => l.code === language) || languages[0];

    const items = languages.map(lang => ({
        label: `${lang.flag} ${lang.name}`,
        onClick: () => setLanguage(lang.code),
        className: language === lang.code ? 'text-primary bg-primary/10' : ''
    }));

    return (
        <Dropdown
            trigger={
                <button className="flex items-center gap-2 px-3 py-2 rounded-xl glass-panel hover:bg-white/5 transition-colors border border-glass-border">
                    <span className="text-lg leading-none">{selectedLang.flag}</span>
                    <span className="text-sm font-semibold text-slate-300">{selectedLang.code}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
            }
            items={items}
            align="right"
        />
    );
};

export default LanguageSelector;
