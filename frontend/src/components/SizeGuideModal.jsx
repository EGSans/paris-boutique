import { X } from 'lucide-react';

export default function SizeGuideModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            ></div>
            <div className="relative bg-white w-full max-w-2xl p-8 shadow-2xl animate-slide-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition"
                >
                    <X size={20} />
                </button>

                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Guía de Tallas</h2>
                <p className="text-slate-500 mb-8 font-light">Encuentra tu ajuste perfecto.</p>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-900 font-bold uppercase tracking-wider text-xs">
                            <tr>
                                <th className="px-6 py-4">Talla</th>
                                <th className="px-6 py-4">Pecho (cm)</th>
                                <th className="px-6 py-4">Cintura (cm)</th>
                                <th className="px-6 py-4">Cadera (cm)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-600">
                            <tr>
                                <td className="px-6 py-4 font-bold text-slate-900">XS</td>
                                <td className="px-6 py-4">80-84</td>
                                <td className="px-6 py-4">60-64</td>
                                <td className="px-6 py-4">86-90</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 font-bold text-slate-900">S</td>
                                <td className="px-6 py-4">85-89</td>
                                <td className="px-6 py-4">65-69</td>
                                <td className="px-6 py-4">91-95</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 font-bold text-slate-900">M</td>
                                <td className="px-6 py-4">90-94</td>
                                <td className="px-6 py-4">70-74</td>
                                <td className="px-6 py-4">96-100</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 font-bold text-slate-900">L</td>
                                <td className="px-6 py-4">95-99</td>
                                <td className="px-6 py-4">75-79</td>
                                <td className="px-6 py-4">101-105</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 font-bold text-slate-900">XL</td>
                                <td className="px-6 py-4">100-104</td>
                                <td className="px-6 py-4">80-84</td>
                                <td className="px-6 py-4">106-110</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 text-xs text-slate-400">
                    <p>* Las medidas son corporales, no de la prenda. Si estás entre dos tallas, te recomendamos la mayor.</p>
                </div>
            </div>
        </div>
    );
}
