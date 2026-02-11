import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Checkout from './pages/Checkout';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

import ScrollToTop from './components/ScrollToTop';
import { ToastProvider } from './context/ToastContext';
import { QuickViewProvider } from './context/QuickViewContext';
import NewsletterPopup from './components/NewsletterPopup';
import Marquee from './components/Marquee';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import NoiseOverlay from './components/NoiseOverlay';

import Login from './pages/Login';
import { AnimatePresence } from 'framer-motion';

function App() {
    return (
        <ToastProvider>
            <QuickViewProvider>
                <CartProvider>
                    <BrowserRouter>
                        <Preloader />
                        <CustomCursor />
                        <NoiseOverlay />
                        <ScrollToTop />
                        <NewsletterPopup />
                        <div className="flex flex-col min-h-screen">
                            <Marquee text="Envíos Gratis en compras superiores a $200.000  —  Nueva Colección Disponible  —  10% OFF en tu primera compra" />
                            <Navbar />
                            <CartDrawer />
                            <WhatsAppButton />
                            <main className="flex-grow">
                                <AnimatePresence mode="wait">
                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/catalog" element={<Catalog />} />
                                        <Route path="/product/:id" element={<ProductDetails />} />
                                        <Route path="/checkout" element={<Checkout />} />
                                        <Route path="/contact" element={<Contact />} />
                                        <Route path="/login" element={<Login />} />
                                        <Route path="/admin" element={<AdminDashboard />} />
                                    </Routes>
                                </AnimatePresence>
                            </main>
                            <Footer />
                        </div>
                    </BrowserRouter>
                </CartProvider>
            </QuickViewProvider>
        </ToastProvider>
    );
}

export default App;
