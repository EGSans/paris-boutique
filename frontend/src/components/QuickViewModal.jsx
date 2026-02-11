import { X, Check } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function QuickViewModal({ product, onClose }) {
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState(null);

    if (!product) return null;

    const handleAddToCart = () => {
        if (!selectedSize) return;
        addToCart(product, selectedSize);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up flex flex-col md:flex-row">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-black hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                {/* Image Side */}
                <div className="w-full md:w-1/2 h-[400px] md:h-auto relative">
                    <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details Side */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">{product.name}</h2>
                    <p className="text-xl text-slate-500 mb-6 font-light">${product.price.toLocaleString()}</p>

                    <p className="text-slate-600 mb-8 leading-relaxed text-sm">
                        {product.description || "Una pieza esencial para tu guardarropa. Diseñada con los mejores materiales para garantizar confort y elegancia."}
                    </p>

                    <div className="mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 block">Seleccionar Talla</span>
                        <div className="flex flex-wrap gap-2">
                            {product.sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 flex items-center justify-center border text-sm transition-all ${selectedSize === size
                                            ? 'border-slate-900 bg-slate-900 text-white'
                                            : 'border-slate-200 text-slate-600 hover:border-slate-900'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={!selectedSize}
                        className={`w-full py-4 text-sm font-bold uppercase tracking-[0.2em] transition-all ${selectedSize
                                ? 'bg-black text-white hover:bg-slate-800'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        {selectedSize ? 'Añadir al Carrito' : 'Selecciona una Talla'}
                    </button>

                    <div className="mt-4 text-center">
                        <Link
                            to={`/product/${product.id}`}
                            onClick={onClose}
                            className="text-xs text-slate-500 hover:text-black border-b border-transparent hover:border-black transition-colors uppercase tracking-widest"
                        >
                            Ver Detalles Completos
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
