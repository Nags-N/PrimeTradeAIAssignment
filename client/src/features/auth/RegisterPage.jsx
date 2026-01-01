import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from './AuthLayout';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, loading, error, clearError } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register(name, email, password);
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <AuthLayout title="Get Started" subtitle="Create your new account">
            <Card>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm text-center">
                            {error}
                        </div>
                    )}

                    <Input
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => { setName(e.target.value); if (error) clearError(); }}
                        required
                    />

                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); if (error) clearError(); }}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); if (error) clearError(); }}
                        required
                        minLength={6}
                    />

                    <Button type="submit" disabled={loading} className="mt-2">
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </Button>

                    <div className="text-center mt-4">
                        <span className="text-slate-500 text-sm">Already have an account? </span>
                        <Link to="/login" className="text-primary hover:text-primary-glow font-medium text-sm transition-colors">
                            Sign In
                        </Link>
                    </div>
                </form>
            </Card>
        </AuthLayout>
    );
};

export default RegisterPage;
