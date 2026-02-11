import { useEffect, useState } from 'react';

export default function Preloader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000); // Show for at least 2 seconds for effect

        const handleLoad = () => setLoading(false);
        window.addEventListener('load', handleLoad);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('load', handleLoad);
        };
    }, []);

    if (!loading) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center animate-fade-out-delay">
            <div className="text-center animate-pulse">
                <span className="font-[Great Vibes] text-6xl text-slate-900 block mb-2">
                    Paris
                </span>
                <span className="font-serif text-sm tracking-[0.5em] uppercase text-slate-400 block ml-2">
                    Boutique
                </span>
            </div>
        </div>
    );
}
