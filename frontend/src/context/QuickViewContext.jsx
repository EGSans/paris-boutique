import { createContext, useContext, useState } from 'react';
import QuickViewModal from '../components/QuickViewModal';

const QuickViewContext = createContext();

export const useQuickView = () => useContext(QuickViewContext);

export const QuickViewProvider = ({ children }) => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const openQuickView = (product) => setSelectedProduct(product);
    const closeQuickView = () => setSelectedProduct(null);

    return (
        <QuickViewContext.Provider value={{ openQuickView, closeQuickView }}>
            {children}
            {selectedProduct && (
                <QuickViewModal
                    product={selectedProduct}
                    onClose={closeQuickView}
                />
            )}
        </QuickViewContext.Provider>
    );
};
