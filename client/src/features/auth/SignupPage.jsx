import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const SignupPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const { register, error, clearError, loading } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) clearError();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register(formData.name, formData.email, formData.password);
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
            {/* Ambient Background Elements */}
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse delay-1000" />

            <div className="relative w-full max-w-md glass-panel p-8 rounded-2xl border-t border-glass-border animate-slide-up">
                <div className="text-center mb-8">
                    <h1 className="font-display text-4xl font-bold mb-2 tracking-tight">
                        <span className="text-text-main">JOIN</span>
                        <span className="text-primary text-glow">NETWORK</span>
                    </h1>
                    <p className="text-text-muted">Create new user protocol</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm animate-fade-in">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-primary font-bold ml-1">Identity Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-surface-alt border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary focus:border-secondary focus:shadow-[0_0_15px_rgba(255,0,85,0.1)] transition-all duration-300 placeholder-text-muted/50"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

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
                            placeholder="Choose a password"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full relative overflow-hidden group bg-transparent border border-primary text-primary hover:bg-primary hover:text-background"
                        variant="outline"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                Registering...
                            </span>
                        ) : (
                            <span className="relative z-10">INITIALIZE ACCOUNT</span>
                        )}
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-text-muted">
                    <p>Already authorized?</p>
                    <Link to="/login" className="text-primary hover:text-text-main transition-colors font-bold uppercase tracking-wide mt-2 inline-block border-b border-primary/30 hover:border-primary">
                        access_terminal
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
