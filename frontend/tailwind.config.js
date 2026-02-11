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
                serif: ['"Playfair Display"', 'serif'],
                cursive: ['"Great Vibes"', 'cursive'],
            },
            colors: {
                paris: {
                    50: '#f9fafb',
                    100: '#f3f4f6',
                    200: '#e5e7eb',
                    300: '#d1d5db', // Light Gray
                    400: '#9ca3af',
                    500: '#6b7280', // Medium Gray
                    600: '#4b5563',
                    700: '#374151',
                    800: '#1f2937', // Dark Gray
                    900: '#111827', // Very Dark Gray
                    950: '#000000', // Black
                },
                slate: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    850: '#1e293b',
                }
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-out',
                'slide-up': 'slideUp 0.8s ease-out',
                'slide-in-right': 'slideInRight 0.4s ease-out',
                'marquee': 'marquee 25s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-100%)' },
                },
            }
        },
    },
    plugins: [],
}
