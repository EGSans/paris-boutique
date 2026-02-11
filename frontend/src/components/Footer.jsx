import { Facebook, Instagram, Phone, MapPin, Mail, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10 text-slate-600">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
                    {/* Brand  - Center on mobile, left on desktop */}
                    <div className="md:col-span-4 flex flex-col items-start">
                        <Link to="/" className="group leading-none mb-6">
                            <span className="font-[Great Vibes] text-4xl text-slate-900">
                                Paris<span className="font-serif text-lg ml-1 tracking-widest uppercase font-bold text-slate-400">Boutique</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-8 max-w-sm font-light text-slate-500">
                            Moda curada para quienes entienden que el estilo es una forma de decir quién eres sin tener que hablar.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-black transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
                            <a href="#" className="text-slate-400 hover:text-black transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
                            <a href="#" className="text-slate-400 hover:text-black transition-colors"><Twitter size={20} strokeWidth={1.5} /></a>
                        </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block md:col-span-2"></div>

                    {/* Links */}
                    <div className="md:col-span-2">
                        <h3 className="text-slate-900 font-bold uppercase tracking-widest text-xs mb-6">Colecciones</h3>
                        <ul className="space-y-3">
                            <li><Link to="/catalog" className="text-sm hover:text-black transition-colors">Lo Nuevo</Link></li>
                            <li><Link to="/catalog?category=vestidos" className="text-sm hover:text-black transition-colors">Vestidos</Link></li>
                            <li><Link to="/catalog?category=accesorios" className="text-sm hover:text-black transition-colors">Accesorios</Link></li>
                            <li><Link to="/catalog?sale=true" className="text-sm hover:text-black transition-colors text-red-600">Sale</Link></li>
                        </ul>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-2">
                        <h3 className="text-slate-900 font-bold uppercase tracking-widest text-xs mb-6">Empresa</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-sm hover:text-black transition-colors">Historia</Link></li>
                            <li><Link to="/contact" className="text-sm hover:text-black transition-colors">Contacto</Link></li>
                            <li><Link to="/stores" className="text-sm hover:text-black transition-colors">Tiendas</Link></li>
                            <li><Link to="/careers" className="text-sm hover:text-black transition-colors">Carreras</Link></li>
                        </ul>
                    </div>

                    {/* Links */}
                    <div className="md:col-span-2">
                        <h3 className="text-slate-900 font-bold uppercase tracking-widest text-xs mb-6">Ayuda</h3>
                        <ul className="space-y-3">
                            <li><Link to="/faq" className="text-sm hover:text-black transition-colors">Preguntas</Link></li>
                            <li><Link to="/shipping" className="text-sm hover:text-black transition-colors">Envíos</Link></li>
                            <li><Link to="/returns" className="text-sm hover:text-black transition-colors">Devoluciones</Link></li>
                            <li><Link to="/admin" className="text-sm hover:text-black transition-colors opacity-50">Log In</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 uppercase tracking-wider">
                    <p>© {new Date().getFullYear()} Paris Boutique. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-black transition">Privacidad</a>
                        <a href="#" className="hover:text-black transition">Términos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
