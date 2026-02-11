import { useState, useEffect } from 'react';
import { Trash2, Plus, LogOut, Package, Search, ChevronRight, TrendingUp, AlertCircle, DollarSign, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const navigate = useNavigate();

    // New Product Form State
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Vestidos',
        imageUrl: '',
        stock: 10
    });

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            navigate('/login');
        } else {
            fetchProducts();
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    const fetchProducts = () => {
        setLoading(true);
        fetch('http://localhost:8081/api/products')
            .then(res => res.json())
            .then(setProducts)
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Seguro que quieres eliminar este producto?')) return;

        try {
            await fetch(`http://localhost:8081/api/products/${id}`, { method: 'DELETE' });
            setProducts(prev => prev.filter(p => p.id !== id));
        } catch (error) {
            console.error("Error deleting:", error);
            alert("Error al eliminar");
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const productToSend = {
                ...newProduct,
                price: parseFloat(newProduct.price),
                stock: parseInt(newProduct.stock),
                sizes: ['S', 'M', 'L'] // Default sizes for now
            };

            const res = await fetch('http://localhost:8081/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productToSend)
            });

            if (res.ok) {
                setShowAddForm(false);
                setNewProduct({ name: '', description: '', price: '', category: 'Vestidos', imageUrl: '', stock: 10 });
                fetchProducts();
                alert('Producto Creado Exitosamente');
            }
        } catch (error) {
            console.error("Error creating:", error);
        }
    };

    // Derived Stats
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.stock < 5).length;
    const totalValue = products.reduce((acc, curr) => acc + (curr.price * curr.stock), 0);

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 relative overflow-hidden font-sans text-slate-900">
            {/* Elegant Background - Light & Airy */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-pink-50 to-transparent pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-amber-100/40 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-slate-200 pb-8"
                >
                    <div className="flex items-center gap-6">
                        <div className="bg-white p-4 rounded-full border border-pink-100 shadow-sm">
                            <Package className="text-pink-400" size={32} strokeWidth={1} />
                        </div>
                        <div>
                            <h1 className="text-5xl font-serif text-slate-900 mb-2 tracking-tight">Panel de Control</h1>
                            <p className="text-slate-500 font-light tracking-wide text-sm uppercase">Gestiona tu catálogo con elegancia</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setShowAddForm(!showAddForm)}
                            className="flex items-center gap-3 bg-pink-500 text-white px-8 py-3 shadow-lg shadow-pink-200 hover:bg-pink-600 uppercase tracking-widest text-xs font-bold transition-all rounded-sm"
                        >
                            <Plus size={16} /> Nuevo Producto
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleLogout}
                            className="flex items-center gap-3 bg-white text-slate-500 hover:text-pink-500 px-8 py-3 border border-slate-200 hover:border-pink-200 shadow-sm transition-all uppercase tracking-widest text-xs font-bold rounded-sm"
                        >
                            <LogOut size={16} /> Salir
                        </motion.button>
                    </div>
                </motion.div>

                {/* Stats Grid - Clean & White */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {[
                        { label: 'Productos Totales', value: totalProducts, icon: ShoppingBag, color: 'text-indigo-400', bg: 'bg-indigo-50' },
                        { label: 'Stock Bajo', value: lowStockProducts, icon: AlertCircle, alert: lowStockProducts > 0, color: 'text-amber-500', bg: 'bg-amber-50' },
                        { label: 'Valor Inventario', value: `$${totalValue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className="group relative p-8 bg-white rounded-xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-pink-100 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-pink-500 transition-colors">{stat.label}</span>
                                <div className={`p-3 rounded-full ${stat.bg} ${stat.alert ? 'bg-amber-100' : ''}`}>
                                    <stat.icon className={`${stat.color} ${stat.alert ? 'text-amber-600' : ''}`} size={20} strokeWidth={1.5} />
                                </div>
                            </div>
                            <div className="text-4xl font-serif text-slate-800 font-medium group-hover:translate-x-1 transition-transform duration-300">{stat.value}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Modal Form */}
                <AnimatePresence>
                    {showAddForm && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setShowAddForm(false)}
                                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-all"
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-slate-200"
                            >
                                <div className="p-12">
                                    <div className="flex justify-between items-center mb-10 border-b border-slate-200 pb-6">
                                        <h2 className="text-3xl font-serif text-slate-800 tracking-tight">
                                            {newProduct.id ? 'Editar Producto' : 'Nuevo Producto'}
                                        </h2>
                                        <button
                                            onClick={() => setShowAddForm(false)}
                                            className="text-slate-400 hover:text-pink-500 transition-colors"
                                        >
                                            <LogOut className="rotate-45" size={24} strokeWidth={1} />
                                        </button>
                                    </div>
                                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-3">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre</label>
                                            <input type="text" required
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all placeholder-slate-400"
                                                placeholder="Ej. Vestido Floral"
                                                value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                            />
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Categoría</label>
                                            <div className="relative">
                                                <select
                                                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                                                    value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                                >
                                                    <option value="Vestidos">Vestidos</option>
                                                    <option value="Blusas">Blusas</option>
                                                    <option value="Jeans">Jeans</option>
                                                    <option value="Faldas">Faldas</option>
                                                    <option value="Tops">Tops</option>
                                                    <option value="Enterizos">Enterizos</option>
                                                    <option value="Shorts">Shorts</option>
                                                    <option value="Chaquetas">Chaquetas</option>
                                                    <option value="Zapatos">Zapatos</option>
                                                    <option value="Accesorios">Accesorios</option>
                                                    <option value="Abrigos">Abrigos</option>
                                                </select>
                                                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none rotate-90" size={16} />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Precio</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-serif text-lg">$</span>
                                                <input type="number" required
                                                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 pl-10 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all placeholder-slate-400"
                                                    value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Stock</label>
                                            <input type="number" required
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all placeholder-slate-400"
                                                value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })}
                                            />
                                        </div>

                                        <div className="space-y-3 md:col-span-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Imagen URL</label>
                                            <input type="url" required
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all placeholder-slate-400"
                                                value={newProduct.imageUrl} onChange={e => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                                            />
                                        </div>

                                        <div className="space-y-3 md:col-span-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Descripción</label>
                                            <textarea required rows={3}
                                                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-800 focus:border-pink-500 focus:bg-white outline-none transition-all resize-none placeholder-slate-400"
                                                value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                                            />
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.01 }}
                                            whileTap={{ scale: 0.99 }}
                                            className="md:col-span-2 bg-pink-500 text-white font-bold py-4 uppercase tracking-widest transition-colors mt-6 hover:bg-pink-600 rounded-lg shadow-lg shadow-pink-200"
                                        >
                                            {newProduct.id ? 'Guardar Cambios' : 'Registrar Producto'}
                                        </motion.button>
                                    </form>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Product List - Light & Elegant Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden mb-24">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-slate-600">
                            <thead className="bg-slate-50 text-slate-400 uppercase text-[11px] font-bold tracking-widest border-b border-slate-200">
                                <tr>
                                    <th className="px-8 py-6">Producto</th>
                                    <th className="px-8 py-6">Categoría</th>
                                    <th className="px-8 py-6">Precio</th>
                                    <th className="px-8 py-6">Stock</th>
                                    <th className="px-8 py-6 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                <AnimatePresence>
                                    {products.map((product, index) => (
                                        <motion.tr
                                            key={product.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="hover:bg-pink-50/30 transition-colors group"
                                        >
                                            <td className="px-8 py-5 flex items-center gap-6">
                                                <div className="relative w-14 h-18 overflow-hidden bg-slate-100 rounded-md shadow-sm border border-slate-200">
                                                    <img src={product.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                                </div>
                                                <span className="font-serif text-lg text-slate-800 font-medium group-hover:text-pink-600 transition-colors">{product.name}</span>
                                            </td>
                                            <td className="px-8 py-5">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="px-8 py-5 font-serif text-slate-800 text-lg font-bold text-pink-500">${product.price.toLocaleString()}</td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-emerald-400' : 'bg-red-400'}`} />
                                                    <span className={`text-xs font-bold uppercase tracking-wide ${product.stock <= 5 ? "text-red-500" : "text-slate-500"}`}>
                                                        {product.stock > 0 ? `${product.stock}` : 'Agotado'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <motion.button
                                                    whileHover={{ scale: 1.1, color: '#ec4899' }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleDelete(product.id)}
                                                    className="text-slate-400 hover:text-pink-500 p-2 transition-colors"
                                                    title="Eliminar"
                                                >
                                                    <Trash2 size={18} strokeWidth={1.5} />
                                                </motion.button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                        {products.length === 0 && !loading && (
                            <div className="text-center py-24">
                                <Search className="mx-auto h-12 w-12 text-slate-300 mb-4" strokeWidth={1} />
                                <h3 className="text-2xl font-serif text-slate-800 mb-2">Colección Vacía</h3>
                                <p className="text-slate-500 font-light text-sm uppercase tracking-widest">Inicia tu inventario exclusivo</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
