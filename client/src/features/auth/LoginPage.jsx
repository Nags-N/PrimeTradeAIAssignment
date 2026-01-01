import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const { login, error, clearError, loading } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) clearError();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(formData.email, formData.password);
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
            {/* Ambient Background Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse delay-1000" />

            <div className="relative w-full max-w-md glass-panel p-8 rounded-2xl border-t border-glass-border animate-slide-up">
                <div className="text-center mb-8">
                    <h1 className="font-display text-4xl font-bold mb-2 tracking-tight">
                        <span className="text-text-main">PRIME</span>
                        <span className="text-primary text-glow">TRADE</span>
                    </h1>
                    <p className="text-text-muted">Initialize session to continue</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm animate-fade-in">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-primary font-bold ml-1">Email Access</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-surface-alt border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,242,234,0.1)] transition-all duration-300 placeholder-text-muted/50"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-primary font-bold ml-1">Security Key</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full bg-surface-alt border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,242,234,0.1)] transition-all duration-300 placeholder-text-muted/50"
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full relative overflow-hidden group"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
                                Authenticating...
                            </span>
                        ) : (
                            <span className="relative z-10">INITIATE LOGIN</span>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1s_infinite]" />
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-text-muted">
                    <p>New to the system?</p>
                    <Link to="/signup" className="text-primary hover:text-text-main transition-colors font-bold uppercase tracking-wide mt-2 inline-block border-b border-primary/30 hover:border-primary">
                        create_account_protocol
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
