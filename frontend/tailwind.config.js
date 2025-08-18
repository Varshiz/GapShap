import daisyui from "daisyui";
import daisyUIThemes from "daisyui/src/theming/themes";
/** @type {import('tailwindcss').Config} */
export default {
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		extend: {
			colors: {
				// GapShap Custom Colors
				primary: {
					50: '#eef2ff',
					100: '#e0e7ff',
					200: '#c7d2fe',
					300: '#a5b4fc',
					400: '#818cf8',
					500: '#6366f1',
					600: '#4f46e5',
					700: '#4338ca',
					800: '#3730a3',
					900: '#312e81',
					950: '#1e1b4b',
				},
				secondary: {
					50: '#ecfeff',
					100: '#cffafe',
					200: '#a5f3fc',
					300: '#67e8f9',
					400: '#22d3ee',
					500: '#06b6d4',
					600: '#0891b2',
					700: '#0e7490',
					800: '#155e75',
					900: '#164e63',
					950: '#083344',
				},
				accent: {
					50: '#fffbeb',
					100: '#fef3c7',
					200: '#fde68a',
					300: '#fcd34d',
					400: '#fbbf24',
					500: '#f59e0b',
					600: '#d97706',
					700: '#b45309',
					800: '#92400e',
					900: '#78350f',
					950: '#451a03',
				},
				// Dark Theme Backgrounds
				dark: {
					50: '#f8fafc',
					100: '#f1f5f9',
					200: '#e2e8f0',
					300: '#cbd5e1',
					400: '#94a3b8',
					500: '#64748b',
					600: '#475569',
					700: '#334155',
					800: '#1e293b',
					900: '#0f172a',
					950: '#020617',
				},
				// GapShap Specific
				gapshap: {
					bg: '#0a0a0a',
					'bg-secondary': '#111111',
					'bg-tertiary': '#1a1a1a',
					'bg-card': '#1e1e1e',
					'bg-hover': '#2a2a2a',
					border: '#374151',
					'border-secondary': '#4b5563',
					'border-accent': '#6366f1',
				}
			},
			fontFamily: {
				'sans': ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
				'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'Andale Mono', 'Ubuntu Mono', 'monospace'],
			},
			animation: {
				'fade-in': 'fadeIn 0.3s ease-out',
				'slide-in-left': 'slideInLeft 0.4s ease-out',
				'slide-in-right': 'slideInRight 0.4s ease-out',
				'scale-in': 'scaleIn 0.3s ease-out',
				'pulse-slow': 'pulse 2s ease-in-out infinite',
				'shimmer': 'shimmer 1.5s infinite',
				'float': 'float 3s ease-in-out infinite',
				'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				slideInLeft: {
					'0%': { opacity: '0', transform: 'translateX(-20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				slideInRight: {
					'0%': { opacity: '0', transform: 'translateX(20px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				scaleIn: {
					'0%': { opacity: '0', transform: 'scale(0.95)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' },
				},
				bounceGentle: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-5px)' },
				},
				shimmer: {
					'0%': { backgroundPosition: '-200px 0' },
					'100%': { backgroundPosition: 'calc(200px + 100%) 0' },
				},
			},
			backdropBlur: {
				xs: '2px',
			},
			boxShadow: {
				'neon': '0 0 20px rgba(99, 102, 241, 0.3)',
				'neon-hover': '0 0 30px rgba(99, 102, 241, 0.5)',
				'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
				'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
				'gradient-primary': 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
				'gradient-secondary': 'linear-gradient(135deg, #06b6d4 0%, #f59e0b 100%)',
			},
			transitionTimingFunction: {
				'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
				'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
			},
		},
	},
	plugins: [require("daisyui")],
	daisyui: {
		themes: [
			{
				gapshap: {
					"primary": "#6366f1",
					"secondary": "#06b6d4",
					"accent": "#f59e0b",
					"neutral": "#1a1a1a",
					"base-100": "#0a0a0a",
					"base-200": "#111111",
					"base-300": "#1a1a1a",
					"info": "#3b82f6",
					"success": "#10b981",
					"warning": "#f59e0b",
					"error": "#ef4444",
				},
			},
		],
		darkTheme: "gapshap",
	},
};