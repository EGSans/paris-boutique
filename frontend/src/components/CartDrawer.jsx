import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
    const { cart, removeFromCart, updateQuantity, total, isDrawerOpen, setIsDrawerOpen } = useCart();

    if (!isDrawerOpen) return null;

    return (
        <div className="fixed inset-0 z-[60]">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity animate-fade-in"
                onClick={() => setIsDrawerOpen(false)}
            ></div>

            {/* Drawer */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="flex items-center justify-between p-8 border-b border-slate-100">
                    <h2 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
                        Tu Carrito <span className="text-sm font-sans font-normal text-slate-500">({cart.length})</span>
                    </h2>
                    <button
                        onClick={() => setIsDrawerOpen(false)}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition"
                    >
                        <X size={24} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                    {cart.length === 0 ? (
                        <div className="text-center py-20">
                            <ShoppingBag size={48} className="mx-auto text-slate-200 mb-4 stroke-1" />
                            <p className="text-slate-500 mb-6 font-light">Tu carrito está vacío.</p>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="text-slate-900 border-b border-slate-900 font-medium text-sm tracking-widest uppercase pb-1 hover:text-slate-600 hover:border-slate-600 transition"
                            >
                                Seguir comprando
                            </button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6">
                                <div className="w-24 h-32 bg-gray-50 overflow-hidden shrink-0">
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-serif font-bold text-slate-900 text-lg">{item.name}</h3>
                                        <button
                                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                                            className="text-slate-400 hover:text-red-500 transition"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <p className="text-xs uppercase tracking-widest text-slate-500 mb-auto">Talla: {item.selectedSize}</p>

                                    <div className="flex justify-between items-end mt-4">
                                        <div className="flex items-center border border-slate-200">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                                                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="text-sm font-medium w-8 text-center text-slate-900">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                                                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <p className="text-slate-900 font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-8 border-t border-slate-100 bg-white">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-slate-500 text-sm uppercase tracking-widest">Subtotal</span>
                            <span className="text-2xl font-serif font-bold text-slate-900">${total.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-slate-400 mb-6 text-center">Impuestos y envío calculados al finalizar compra.</p>
                        <Link
                            to="/checkout"
                            onClick={() => setIsDrawerOpen(false)}
                            className="block w-full py-4 bg-slate-900 text-white rounded-none text-center font-bold text-sm uppercase tracking-widest hover:bg-black transition"
                        >
                            Finalizar Compra
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
