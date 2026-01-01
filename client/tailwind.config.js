/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                display: ['Rajdhani', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                background: '#02040a', // Deep void
                surface: '#0b101b', // Slightly lighter
                primary: '#00f2ea', // Cyan Neon
                secondary: '#ff0055', // Pink Neon
                accent: '#7c3aed', // Purple
                glass: 'rgba(11, 16, 27, 0.4)',
                'glass-border': 'rgba(255, 255, 255, 0.08)',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #00f2ea33 0deg, #7c3aed33 180deg, #00f2ea33 360deg)',
            },
            animation: {
                'fade-in': 'fadeIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'slide-up': 'slideUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                'glow-pulse': 'glowPulse 3s ease-in-out infinite',
                'border-beam': 'borderBeam 4s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px) scale(0.95)' },
                    '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
                },
                glowPulse: {
                    '0%, 100%': { boxShadow: '0 0 20px -5px rgba(0, 242, 234, 0.3)' },
                    '50%': { boxShadow: '0 0 30px 10px rgba(0, 242, 234, 0.1)' },
                },
                borderBeam: {
                    '0%': { borderImageSource: 'linear-gradient(45deg, #00f2ea, transparent, transparent)' },
                    '50%': { borderImageSource: 'linear-gradient(180deg, transparent, #7c3aed, transparent)' },
                    '100%': { borderImageSource: 'linear-gradient(360deg, transparent, transparent, #00f2ea)' },
                },
            },
            boxShadow: {
                'neon': '0 0 20px -5px var(--tw-shadow-color)',
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            },
        },
    },
    plugins: [],
}
