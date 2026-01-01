import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import ThemeToggle from '../../components/ui/ThemeToggle';
import LanguageSelector from '../../components/ui/LanguageSelector';
import MaskedId from '../../components/ui/MaskedId';
import { Save, User as UserIcon, Shield, Activity, Globe, Monitor, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { updateProfile } from '../../api/authApi';

const ProfilePage = () => {
    const { user, updateUserData } = useAuth();
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            const res = await updateProfile(formData);
            if (res.success) {
                updateUserData(res.data);
                setMessage({ type: 'success', text: 'Protocol identity updated successfully' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Update failed' });
        } finally {
            setLoading(false);
            setTimeout(() => setMessage(null), 5000);
        }
    };

    return (
        <div className="min-h-screen pb-12 relative bg-background overflow-x-hidden">
            <Navbar />

            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-6xl mx-auto px-4 animate-fade-in mt-8 md:mt-12">
                <header className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-2 tracking-tight">
                        USER <span className="text-primary text-glow">CONFIGURATION</span>
                    </h1>
                    <p className="text-text-muted text-lg">Manage your protocol identity and system preferences.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Identity Overview */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="glass-panel p-8 rounded-2xl text-center relative overflow-hidden flex flex-col items-center border-primary/10">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />

                            <div className="relative mb-6">
                                <Avatar
                                    src={user?.avatar}
                                    fallback={user?.name?.charAt(0) || 'U'}
                                    className="w-24 h-24 text-3xl ring-4 ring-primary/20 shadow-neon bg-surface-alt"
                                />
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full border-4 border-surface flex items-center justify-center shadow-lg">
                                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-display font-bold text-text-main">{user?.name}</h3>
                            <div className="flex justify-center mt-2 mb-6">
                                <MaskedId id={user?._id} className="text-primary font-mono text-sm tracking-tighter opacity-80 uppercase" />
                            </div>

                            <div className="w-full space-y-3 pt-6 border-t border-glass-border">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-text-muted italic">Protocol Status:</span>
                                    <span className="text-primary font-bold">ACTIVE</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-text-muted italic">Deployment:</span>
                                    <span className="text-text-main font-mono">1.2.0-STABLE</span>
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-primary/70">System Quick Actions</h4>
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-alt border border-glass-border">
                                    <span className="text-sm text-text-muted">Display Theme</span>
                                    <ThemeToggle />
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-alt border border-glass-border">
                                    <span className="text-sm text-text-muted">System Language</span>
                                    <LanguageSelector />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Identity Update Formal & More Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-panel p-8 rounded-2xl relative border-primary/5">
                            <h2 className="text-2xl font-display font-bold text-text-main mb-8 flex items-center gap-3">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                </svg>
                                Protocol Identity Settings
                            </h2>

                            {message && (
                                <div className={`mb-6 p-4 rounded-xl border animate-fade-in flex items-center gap-3 ${message.type === 'success'
                                    ? 'bg-primary/10 border-primary/20 text-primary shadow-[0_0_15px_rgba(0,242,234,0.1)]'
                                    : 'bg-red-500/10 border-red-500/20 text-red-500'
                                    }`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        {message.type === 'success' ? <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path> : <circle cx="12" cy="12" r="10"></circle>}
                                        {message.type === 'success' ? <polyline points="22 4 12 14.01 9 11.01"></polyline> : <line x1="15" y1="9" x2="9" y2="15"></line>}
                                    </svg>
                                    <span className="text-sm font-bold uppercase tracking-wide">{message.text}</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Identity Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(0,242,234,0.1)] transition-all duration-500 backdrop-blur-sm"
                                            placeholder="Enter identity nickname"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Email Access Node</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(0,242,234,0.1)] transition-all duration-500 backdrop-blur-sm"
                                            placeholder="Enter communication address"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <Button type="submit" disabled={loading} variant="primary" className="w-full py-4 text-base tracking-widest shadow-neon rounded-xl group relative overflow-hidden">
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {loading ? 'SYNCHRONIZING...' : 'AUTHORIZE UPDATES'}
                                            {!loading && (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                                                    <path d="M5 12h14"></path>
                                                    <path d="m12 5 7 7-7 7"></path>
                                                </svg>
                                            )}
                                        </span>
                                    </Button>
                                </div>
                            </form>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-4">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-accent flex items-center gap-2">
                                    <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_rgba(124,58,237,0.5)]" />
                                    Security Protocol
                                </h4>
                                <p className="text-sm text-text-muted leading-relaxed">Your data is secured using end-to-end encryption. All profile changes are logged for security verification.</p>
                                <Button variant="ghost" className="w-full border border-accent/20 hover:bg-accent/5 text-xs">VIEW ACCESS LOGS</Button>
                            </div>

                            <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-4">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                                    <div className="w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_rgba(255,0,85,0.5)]" />
                                    Quick Overview
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center bg-surface-alt p-2 px-3 rounded-lg border border-glass-border/10">
                                        <span className="text-[10px] text-text-muted">ACTIVE PROTOCOLS</span>
                                        <span className="text-sm font-bold text-text-main">0</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-surface-alt p-2 px-3 rounded-lg border border-glass-border/10">
                                        <span className="text-[10px] text-text-muted">LAST LOGIN</span>
                                        <span className="text-sm font-bold text-text-main">{new Date().toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
