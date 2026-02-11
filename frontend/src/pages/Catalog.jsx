import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';
import { products as mockProductsData } from '../data/products';
import ScrollReveal from '../components/ScrollReveal';

export default function Catalog() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulating API fetch with fallback to our new enhanced mock data
        fetch('http://localhost:8081/api/products')
            .then(res => res.json())
            .then(data => {
                if (data.length > 0) setProducts(data);
                else setProducts(mockProductsData);
            })
            .catch(err => {
                console.error("Backend Error:", err);
                setProducts(mockProductsData);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="pt-24 pb-12 bg-white min-h-screen animate-fade-in">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Shop</span>
                        <h2 className="text-4xl font-serif font-bold text-slate-900">Nuestra Colección</h2>
                    </div>

                    <button className="flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-slate-600 transition uppercase tracking-widest border-b border-slate-900 pb-1">
                        <Filter size={16} /> Filtrar
                    </button>
                </div>

                {loading ? (
                    <div className="text-slate-500 text-center py-20 font-light">Cargando colección...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {products.map((p, index) => (
                            <ScrollReveal key={p.id} delay={index * 50}>
                                <ProductCard product={p} />
                            </ScrollReveal>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
