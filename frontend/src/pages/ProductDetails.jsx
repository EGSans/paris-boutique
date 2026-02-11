import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { products as mockProductsData } from '../data/products';

import SizeGuideModal from '../components/SizeGuideModal';

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:8081/api/products/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => {
                setProduct(data);
                if (data.sizes && data.sizes.length > 0) {
                    setSelectedSize(data.sizes[0]);
                }
            })
            .catch(err => {
                console.log("Using mock data fallback");
                const found = mockProductsData.find(p => p.id === parseInt(id));
                if (found) {
                    setProduct(found);
                    if (found.sizes && found.sizes.length > 0) setSelectedSize(found.sizes[0]);
                }
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="min-h-screen bg-white flex items-center justify-center text-slate-500">Cargando...</div>;
    if (!product) return <div className="min-h-screen bg-white flex items-center justify-center text-slate-900">Producto no encontrado</div>;

    return (
        <div className="min-h-screen bg-white pt-24 pb-12 animate-fade-in">
            <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
            <div className="max-w-7xl mx-auto px-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-slate-500 hover:text-slate-900 mb-8 transition text-sm uppercase tracking-widest font-medium"
                >
                    <ArrowLeft size={16} className="mr-2" /> Volver
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    {/* Image */}
                    <div className="bg-gray-50 aspect-[3/4] overflow-hidden">
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col pt-4">
                        <div className="mb-8 border-b border-slate-100 pb-8">
                            <span className="text-slate-500 font-bold tracking-[0.2em] text-xs uppercase mb-2 block">{product.category}</span>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">{product.name}</h1>
                            <p className="text-2xl font-light text-slate-900">
                                ${product.price.toLocaleString()}
                            </p>
                        </div>

                        <p className="text-slate-600 leading-relaxed text-base mb-10 font-light max-w-lg">
                            {product.description}
                        </p>

                        {/* Sizes */}
                        <div className="mb-10">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-slate-900 font-bold text-xs uppercase tracking-widest">Selecciona tu talla</h3>
                                <button
                                    onClick={() => setIsSizeGuideOpen(true)}
                                    className="text-xs text-slate-500 underline hover:text-slate-900 transition"
                                >
                                    Guía de Tallas
                                </button>
                            </div>
                            <div className="flex gap-4">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-12 h-12 flex items-center justify-center text-sm transition border
                      ${selectedSize === size
                                                ? 'bg-slate-900 text-white border-slate-900'
                                                : 'bg-white text-slate-500 border-slate-200 hover:border-slate-900 hover:text-slate-900'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 mb-10">
                            <button
                                onClick={() => addToCart(product, selectedSize)}
                                className="flex-1 py-4 bg-slate-900 text-white font-bold text-sm uppercase tracking-widest hover:bg-slate-800 transition flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={18} />
                                Agregar al Carrito
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-6 text-slate-500">
                            <div className="flex items-center gap-3">
                                <Truck size={20} className="text-slate-900 stroke-1" />
                                <span className="text-xs uppercase tracking-wide">Envíos a todo el país</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <ShieldCheck size={20} className="text-slate-900 stroke-1" />
                                <span className="text-xs uppercase tracking-wide">Compra Segura</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-16">
                    <h2 className="text-2xl font-serif font-bold text-slate-900 mb-12 text-center">También te podría gustar</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {mockProductsData.slice(0, 4).map(p => (
                            <div key={p.id} className="group relative bg-white flex flex-col">
                                <a href={`/product/${p.id}`} className="relative aspect-[3/4] overflow-hidden block bg-gray-50">
                                    <img src={p.imageUrl} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0" />
                                    <img src={p.hoverUrl || p.imageUrl} alt={p.name} className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                                </a>
                                <div className="pt-4 text-center">
                                    <h3 className="text-sm font-serif text-slate-900 hover:text-slate-600 transition-colors"><a href={`/product/${p.id}`}>{p.name}</a></h3>
                                    <span className="text-sm font-medium text-slate-500">${p.price.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
