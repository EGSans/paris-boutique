import { ShoppingBag, User, Menu, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { count, setIsDrawerOpen } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', path: '/' },
        { name: 'Colección', path: '/catalog' },
        { name: 'Nosotros', path: '/about' },
        { name: 'Contacto', path: '/contact' },
    ];

    return (
        <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-white py-4 border-b border-slate-100'}`}>
            <div className="max-w-screen-2xl mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="group leading-none flex items-baseline gap-2">
                        <span className="font-serif font-bold text-4xl md:text-5xl text-slate-900 group-hover:text-slate-700 transition-colors tracking-tight">
                            Paris
                        </span>
                        <span className="font-serif italic text-2xl md:text-3xl text-slate-400 group-hover:text-pink-400 transition-colors tracking-wide">
                            Boutique
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative text-sm font-medium tracking-widest uppercase transition-colors py-2 group ${location.pathname === link.path ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 w-full h-px bg-slate-900 origin-left transform transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                    }`} />
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-800 hover:text-slate-500 transition-colors pointer-events-auto">
                            <Search size={22} strokeWidth={1.5} />
                        </button>
                        <button
                            onClick={() => {
                                const isAdmin = localStorage.getItem('isAdmin');
                                window.location.href = isAdmin ? '/admin' : '/login';
                            }}
                            className="hidden md:block p-2 text-slate-800 hover:text-slate-500 transition-colors"
                        >
                            <User size={22} strokeWidth={1.5} />
                        </button>
                        <button
                            onClick={() => setIsDrawerOpen(true)}
                            className="p-2 text-slate-800 hover:text-slate-500 transition-colors relative group"
                        >
                            <ShoppingBag size={22} strokeWidth={1.5} />
                            {count > 0 && (
                                <span className="absolute top-0 right-0 w-4 h-4 text-[10px] flex items-center justify-center bg-black text-white rounded-full">
                                    {count}
                                </span>
                            )}
                        </button>
                        <button className="md:hidden p-2 text-slate-800 hover:text-slate-500">
                            <Menu size={24} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
