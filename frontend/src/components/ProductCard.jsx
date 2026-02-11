import { Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'M');

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
            className="group relative bg-white flex flex-col"
        >
            {/* Image Container */}
            <Link to={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden block bg-gray-50">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <img
                    src={product.hoverUrl || product.imageUrl}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100 scale-105"
                />

                {/* Overlay actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product, selectedSize);
                        }}
                        className="bg-white text-black px-6 py-3 min-w-[140px] font-medium text-xs tracking-widest uppercase hover:bg-black hover:text-white transition-colors"
                    >
                        Añadir
                    </button>
                </div>

                {/* Badges */}
                {product.isNew && (
                    <div className="absolute top-0 left-0 bg-black text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-widest">
                        Nuevo
                    </div>
                )}
            </Link>

            {/* Content */}
            <div className="pt-4 flex flex-col items-center text-center">
                <span className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">{product.category}</span>
                <Link to={`/product/${product.id}`}>
                    <h3 className="text-base font-serif text-slate-900 mb-1 hover:text-slate-600 transition-colors">{product.name}</h3>
                </Link>
                <span className="text-sm font-medium text-slate-900">
                    ${product.price.toLocaleString()}
                </span>

                {/* Size Selection (Optional / Hidden by default in minimal view, can be shown on hover if needed, keeping simple for now) */}
            </div>
        </motion.div>
    );
}
