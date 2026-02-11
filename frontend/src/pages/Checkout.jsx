import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Lock, CreditCard } from 'lucide-react';

export default function Checkout() {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: 'Jamundí',
        phone: '',
        paymentMethod: 'wompi'
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate Wompi Payment Delay
        setTimeout(() => {
            alert('¡Pago con Wompi simulado exitoso!');
            console.log("Order Data:", { items: cart, customer: formData, total });
            clearCart();
            setLoading(false);
            navigate('/');
        }, 2000);
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-white pt-32 text-center text-slate-900">
                <h2 className="text-2xl font-serif font-bold mb-4">Tu carrito está vacío</h2>
                <button onClick={() => navigate('/catalog')} className="text-slate-500 border-b border-slate-500 hover:text-slate-900 hover:border-slate-900 transition pb-1 uppercase tracking-widest text-sm">Volver al catálogo</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-24 pb-20 animate-fade-in">
            <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-12 text-center">Finalizar Compra</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Form */}
                    <div>
                        <div className="flex items-center gap-2 mb-8 pb-4 border-b border-slate-100">
                            <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">1</span>
                            <h2 className="text-xl font-serif font-bold text-slate-900">Datos de Envío</h2>
                        </div>

                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Nombre Completo</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none placeholder-slate-300"
                                    placeholder="Ej. Maria Perez"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Dirección</label>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                                    placeholder="Ej. Carrera 10 # 5-20"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Ciudad</label>
                                    <select
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                                    >
                                        <option value="Jamundí">Jamundí</option>
                                        <option value="Cali">Cali</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Teléfono</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white border border-slate-200 px-4 py-3 text-slate-900 focus:outline-none focus:border-slate-900 transition-colors rounded-none"
                                        placeholder="Ej. 300 123 4567"
                                    />
                                </div>
                            </div>

                            <div className="pt-8 mt-8">
                                <div className="flex items-center gap-2 mb-8 pb-4 border-b border-slate-100">
                                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">2</span>
                                    <h2 className="text-xl font-serif font-bold text-slate-900">Método de Pago</h2>
                                </div>
                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, paymentMethod: 'wompi' })}
                                        className={`flex-1 py-4 px-6 border flex flex-col items-center gap-2 transition-all
                                            ${formData.paymentMethod === 'wompi' ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-slate-200 text-slate-400 hover:border-slate-400'}`}
                                    >
                                        <CreditCard size={24} />
                                        <span className="text-xs font-bold uppercase tracking-widest">Tarjeta / PSE</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, paymentMethod: 'nequi' })}
                                        className={`flex-1 py-4 px-6 border flex flex-col items-center gap-2 transition-all
                                            ${formData.paymentMethod === 'nequi' ? 'border-slate-900 bg-slate-50 text-slate-900' : 'border-slate-200 text-slate-400 hover:border-slate-400'}`}
                                    >
                                        <span className="font-bold text-lg">Nequi</span>
                                        <span className="text-xs font-bold uppercase tracking-widest">Transferencia</span>
                                    </button>
                                </div>
                                <p className="text-xs text-slate-400 mt-4 flex items-center gap-2">
                                    <Lock size={12} />
                                    Tus datos están protegidos y encriptados.
                                </p>
                            </div>
                        </form>
                    </div>

                    {/* Summary */}
                    <div>
                        <div className="bg-gray-50 p-8 sticky top-24">
                            <h2 className="text-xl font-serif font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">Resumen de Orden</h2>
                            <div className="space-y-6 mb-8 max-h-80 overflow-y-auto pr-2">
                                {cart.map((item, idx) => (
                                    <div key={`${item.id}-${idx}`} className="flex justify-between items-start text-sm">
                                        <div className="flex gap-4">
                                            <div className="w-16 h-20 bg-white overflow-hidden border border-slate-100">
                                                <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 font-serif">{item.name}</p>
                                                <p className="text-slate-500 text-xs uppercase tracking-wide mt-1">Talla: {item.selectedSize}</p>
                                                <p className="text-slate-500 text-xs mt-1">Cant: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="font-medium text-slate-900">${(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-slate-200 pt-6 space-y-3">
                                <div className="flex justify-between text-sm text-slate-600">
                                    <span>Subtotal</span>
                                    <span>${total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-600">
                                    <span>Envío</span>
                                    <span>Gratis</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                                    <span className="text-lg font-bold text-slate-900 font-serif">Total</span>
                                    <span className="text-2xl font-bold text-slate-900">${total.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                form="checkout-form"
                                disabled={loading}
                                className="w-full mt-8 py-4 bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-black transition disabled:opacity-50"
                            >
                                {loading ? 'Procesando...' : 'Confirmar Pedido'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
