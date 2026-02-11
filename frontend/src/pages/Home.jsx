import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Shield, Truck, Clock } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
    return (
        <div className="font-sans text-slate-900 animate-fade-in">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
                {/* Background Pattern - Subtle */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <ScrollReveal>
                        <div className="inline-block mb-8">
                            <span className="text-slate-500 font-medium text-sm tracking-[0.2em] uppercase border-b border-slate-300 pb-1">Nueva Colección 2024</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                            Elegancia <span className="italic block font-light">Atemporal</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                            Moda que trasciende tendencias. Piezas icónicas para la mujer contemporánea que define su propio estilo.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link to="/catalog" className="group px-10 py-4 bg-black text-white rounded-none font-medium text-sm tracking-widest uppercase hover:bg-slate-800 transition-all flex items-center gap-2">
                                Ver Colección
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/about" className="group px-10 py-4 bg-transparent border border-slate-900 text-slate-900 rounded-none font-medium text-sm tracking-widest uppercase hover:bg-black hover:text-white transition-all flex items-center gap-2">
                                Nuestra Historia
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
            </section>

            {/* Features Banner - Minimal */}
            <div className="bg-white border-y border-slate-100 py-16 relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <ScrollReveal delay={200}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
                            <div className="flex flex-col items-center gap-4 py-4">
                                <Truck size={32} className="text-slate-800 stroke-1" />
                                <div>
                                    <h3 className="text-slate-900 font-serif font-bold text-lg mb-1">Envío Nacional Gratis</h3>
                                    <p className="text-slate-500 text-sm">En pedidos superiores a $150.000</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-4 py-4">
                                <Shield size={32} className="text-slate-800 stroke-1" />
                                <div>
                                    <h3 className="text-slate-900 font-serif font-bold text-lg mb-1">Calidad Garantizada</h3>
                                    <p className="text-slate-500 text-sm">Materiales seleccionados a mano</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-4 py-4">
                                <Clock size={32} className="text-slate-800 stroke-1" />
                                <div>
                                    <h3 className="text-slate-900 font-serif font-bold text-lg mb-1">Atención Premium</h3>
                                    <p className="text-slate-500 text-sm">Soporte personalizado 24/7</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            {/* Collection Preview */}
            <section className="py-32 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Categorías Destacadas</h2>
                            <div className="w-24 h-1 bg-black mx-auto"></div>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Category 1 */}
                        <ScrollReveal delay={100} className="h-full">
                            <Link to="/catalog?category=vestidos" className="group relative h-[500px] overflow-hidden cursor-pointer shadow-sm block">
                                <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop" alt="Vestidos" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                    <div className="bg-white/90 backdrop-blur-sm px-8 py-4 text-center transform transition-transform duration-500 group-hover:-translate-y-2">
                                        <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-wide uppercase">Vestidos</h3>
                                    </div>
                                </div>
                            </Link>
                        </ScrollReveal>
                        {/* Category 2 */}
                        <ScrollReveal delay={200} className="h-full">
                            <Link to="/catalog?category=casual" className="group relative h-[500px] overflow-hidden cursor-pointer shadow-sm block">
                                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" alt="Casual" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                    <div className="bg-white/90 backdrop-blur-sm px-8 py-4 text-center transform transition-transform duration-500 group-hover:-translate-y-2">
                                        <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-wide uppercase">Casual</h3>
                                    </div>
                                </div>
                            </Link>
                        </ScrollReveal>
                        {/* Category 3 */}
                        <ScrollReveal delay={300} className="h-full">
                            <Link to="/catalog?category=accesorios" className="group relative h-[500px] overflow-hidden cursor-pointer shadow-sm block">
                                <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop" alt="Accesorios" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                    <div className="bg-white/90 backdrop-blur-sm px-8 py-4 text-center transform transition-transform duration-500 group-hover:-translate-y-2">
                                        <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-wide uppercase">Accesorios</h3>
                                    </div>
                                </div>
                            </Link>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Newsletter Minimal */}
            <section className="py-24 bg-black text-white">
                <ScrollReveal>
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <span className="text-slate-400 text-sm tracking-[0.2em] uppercase mb-4 block">Newsletter</span>
                        <h2 className="text-4xl font-serif font-bold mb-8">Únete al mundo Paris Boutique</h2>
                        <p className="text-slate-300 text-lg mb-10 font-light">Recibe actualizaciones sobre nuevas colecciones y eventos exclusivos.</p>
                        <form className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto border-b border-white pb-2">
                            <input type="email" placeholder="Tu correo electrónico" className="flex-1 px-4 py-3 bg-transparent border-none text-white focus:outline-none placeholder-slate-500" />
                            <button type="button" className="px-6 py-3 bg-transparent text-white font-bold hover:text-slate-300 transition uppercase tracking-widest text-sm">
                                Suscribirse
                            </button>
                        </form>
                    </div>
                </ScrollReveal>
            </section>
        </div>
    );
}
