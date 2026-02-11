import { useState, useEffect } from 'react';
import { X, Mail } from 'lucide-react';

export default function NewsletterPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [email, setEmail] = useState('');

    useEffect(() => {
        // Show popup after 5 seconds
        const timer = setTimeout(() => {
            // Check if already subscribed or dismissed in session (simplified)
            if (!sessionStorage.getItem('newsletter_dismissed')) {
                setIsVisible(true);
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        sessionStorage.setItem('newsletter_dismissed', 'true');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`¡Gracias por suscribirte con ${email}! (Simulación)`);
        handleDismiss();
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4 sm:p-0">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
                onClick={handleDismiss}
            ></div>

            {/* Popup */}
            <div className="relative bg-white w-full max-w-lg shadow-2xl animate-slide-up sm:rounded-none overflow-hidden flex flex-col sm:flex-row">
                {/* Image Section (Desktop only) */}
                <div className="hidden sm:block w-2/5 bg-slate-100 relative">
                    <img
                        src="https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=600&auto=format&fit=crop"
                        alt="Newsletter"
                        className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
                    />
                </div>

                {/* Content Section */}
                <div className="w-full sm:w-3/5 p-8 relative">
                    <button
                        onClick={handleDismiss}
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition"
                    >
                        <X size={20} />
                    </button>

                    <div className="mb-6">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1 block">Únete al club</span>
                        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">10% OFF</h2>
                        <p className="text-slate-600 text-sm font-light leading-relaxed">
                            Suscríbete a nuestro newsletter y recibe un 10% de descuento en tu primera compra.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Tu correo electrónico"
                                className="w-full border border-slate-200 pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-slate-900 transition-colors"
                            />
                        </div>
                        <button type="submit" className="w-full bg-slate-900 text-white font-bold text-xs uppercase tracking-widest py-3 hover:bg-black transition">
                            Suscribirme
                        </button>
                    </form>
                    <p className="mt-4 text-[10px] text-slate-400 text-center">
                        Puedes cancelar tu suscripción en cualquier momento.
                    </p>
                </div>
            </div>
        </div>
    );
}
