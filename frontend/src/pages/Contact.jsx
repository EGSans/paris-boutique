import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
    return (
        <div className="min-h-screen bg-white pt-24 pb-12 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Hablemos</span>
                    <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">Contacto</h1>
                    <div className="w-16 h-0.5 bg-slate-900 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Visítanos</h2>
                            <p className="text-slate-600 font-light text-lg leading-relaxed">
                                Estamos ubicados en el corazón de Jamundí. Ven a conocer nuestra colección exclusiva y recibe asesoría personalizada.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                                    <MapPin size={20} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">Dirección</p>
                                    <p className="text-slate-500 font-light">CC Alfaguara, Local 102<br />Jamundí, Valle del Cauca</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                                    <Phone size={20} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">WhatsApp</p>
                                    <p className="text-slate-500 font-light">+57 300 123 4567</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
                                    <Mail size={20} strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-1">Email</p>
                                    <p className="text-slate-500 font-light">ventas@parisboutique.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Síguenos</h3>
                            <div className="flex gap-4">
                                <a href="#" className="p-3 bg-gray-50 text-slate-900 hover:bg-slate-900 hover:text-white transition rounded-full">
                                    <Instagram size={20} strokeWidth={1.5} />
                                </a>
                                <a href="#" className="p-3 bg-gray-50 text-slate-900 hover:bg-slate-900 hover:text-white transition rounded-full">
                                    <Facebook size={20} strokeWidth={1.5} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-gray-50 p-10 md:p-12">
                        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-8">Envíanos un mensaje</h2>
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado (Simulado)'); }}>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Nombre</label>
                                <input type="text" className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none placeholder-slate-300" placeholder="Tu nombre" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email</label>
                                <input type="email" className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none placeholder-slate-300" placeholder="tu@email.com" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Mensaje</label>
                                <textarea rows="4" className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none placeholder-slate-300" placeholder="¿En qué podemos ayudarte?"></textarea>
                            </div>
                            <button className="w-full py-4 bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-black transition shadow-lg shadow-black/5">
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
