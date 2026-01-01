import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const navItems = [
        { label: 'Overview', path: '/dashboard' },
        { label: 'Tasks', path: '/dashboard/tasks' },
    ];

    return (
        <div className="min-h-screen bg-background text-slate-100 font-sans">
            {/* Navbar */}
            <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <h1 className="text-xl font-bold tracking-tighter">
                            Prime<span className="text-primary">Trade</span>AI
                        </h1>
                        <nav className="hidden md:flex gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${(location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path)))
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:block text-right">
                            <p className="text-sm font-medium text-white">{user?.name}</p>
                            <p className="text-xs text-slate-500">{user?.email}</p>
                        </div>
                        <Button variant="outline" onClick={logout} className="px-4 py-2 text-sm">
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 animate-fade-in">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
