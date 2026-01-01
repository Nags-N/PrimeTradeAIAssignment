import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import Button from './ui/Button';
import Avatar from './ui/Avatar';
import Dropdown from './ui/Dropdown';
import SearchBar from './ui/SearchBar';
import Breadcrumb from './ui/Breadcrumb';
import ThemeToggle from './ui/ThemeToggle';
import LanguageSelector from './ui/LanguageSelector';
import MaskedId from './ui/MaskedId';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { t } = useLanguage();
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => location.pathname === path;

    const userDropdownItems = [
        {
            label: t('profile'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            ),
            onClick: () => navigate('/profile'),
        },
        {
            label: t('settings'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1.82.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
            ),
            onClick: () => navigate('/profile'),
        },
        { type: 'divider' },
        {
            label: t('logout'),
            className: 'text-red-400 hover:text-red-500 hover:bg-red-500/10',
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
            ),
            onClick: logout,
        },
    ];

    return (
        <nav className="glass-navbar px-6 py-4 mb-8">
            <div className="flex items-center justify-between gap-4">

                {/* Left Section: Logo & Breadcrumb */}
                <div className="flex items-center gap-6 min-w-fit">
                    <Link to="/dashboard" className="font-display text-2xl font-bold tracking-tight hover:scale-105 transition-transform duration-300">
                        <span className="text-text-main">PRIME</span>
                        <span className="text-primary text-glow">TRADE</span>
                    </Link>

                    <div className="hidden lg:block w-px h-8 bg-glass-border"></div>

                    <div className="hidden lg:block">
                        <Breadcrumb />
                    </div>
                </div>

                {/* Center Section: Search & Nav Links */}
                <div className="flex items-center gap-6 flex-1 justify-center">
                    <div className="hidden md:block">
                        <SearchBar />
                    </div>

                    <div className="hidden xl:flex items-center gap-1">
                        <Link to="/dashboard">
                            <Button variant={isActive('/dashboard') ? 'glow' : 'ghost'} className="px-4 py-2 text-sm rounded-lg">
                                {t('dashboard')}
                            </Button>
                        </Link>
                        <Link to="/tasks">
                            <Button variant={isActive('/tasks') ? 'glow' : 'ghost'} className="px-4 py-2 text-sm rounded-lg">
                                {t('tasks')}
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Right Section: Actions & Profile */}
                <div className="flex items-center gap-4">
                    <LanguageSelector />
                    <ThemeToggle />

                    <div className="w-px h-8 bg-glass-border mx-2"></div>

                    <Dropdown
                        align="right"
                        trigger={
                            <div className="flex items-center gap-3 hover:bg-white/5 p-1.5 pr-3 rounded-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-glass-border">
                                <Avatar
                                    src={user?.avatar}
                                    fallback={user?.name?.charAt(0) || 'U'}
                                    className="ring-2 ring-primary/20"
                                />
                                <div className="hidden sm:block text-right">
                                    <p className="text-sm text-text-main font-bold leading-none">{user?.name || 'User'}</p>
                                    <div className="mt-1 opacity-80 flex justify-end">
                                        <MaskedId id={user?._id} className="text-[10px] text-primary" />
                                    </div>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 hidden sm:block">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </div>
                        }
                        items={userDropdownItems}
                    />
                </div>
            </div>

            {/* Mobile Search - Visible only on small screens */}
            <div className="md:hidden mt-4">
                <SearchBar className="w-full" />
            </div>
        </nav>
    );
};

export default Navbar;
