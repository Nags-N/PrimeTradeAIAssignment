import React, { useEffect } from 'react';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen bg-background text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="w-full max-w-md animate-slide-up relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-sans font-bold tracking-tight text-text-main mb-2 tracking-tighter">
                        Prime<span className="text-primary">Trade</span>AI
                    </h1>
                    <p className="text-slate-400">{subtitle}</p>
                </div>
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
