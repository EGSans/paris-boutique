import { createContext, useContext, useState, useCallback } from 'react';
import { X, Check, Info, AlertCircle } from 'lucide-react';

const ToastContext = createContext();

export function useToast() {
    return useContext(ToastContext);
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'success') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            removeToast(id);
        }, 3000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className="animate-slide-up bg-slate-900 text-white px-6 py-4 rounded-none shadow-2xl flex items-center gap-4 min-w-[300px] pointer-events-auto justify-between"
                    >
                        <div className="flex items-center gap-3">
                            {toast.type === 'success' && <Check size={18} className="text-green-400" />}
                            {toast.type === 'error' && <AlertCircle size={18} className="text-red-400" />}
                            {toast.type === 'info' && <Info size={18} className="text-blue-400" />}
                            <span className="text-sm font-medium tracking-wide">{toast.message}</span>
                        </div>
                        <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-white transition">
                            <X size={14} />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
