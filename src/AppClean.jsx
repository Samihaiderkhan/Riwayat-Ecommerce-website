import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

// Layout & UI
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Newsletter from './components/layout/Newsletter';
import CartDrawer from './components/ui/CartDrawer';
import ProductModal from './components/ui/ProductModal';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/checkout';
import Login from './pages/Login';
import Signup from './pages/SignIn';
import AdminDashboard from './pages/Dashboard';
import Account from './pages/Account';
import ProductPage from './pages/Product';

import ProtectedRoute from './components/ProtectedRoute';
import { auth } from './lib/firebase';

function AppShell() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const navigate = useNavigate();

  const isHydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('riwayat_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCartItems(parsed);
      }
    } catch (e) {
      console.warn('Could not parse cart from localStorage', e);
    } finally {
      isHydrated.current = true;
    }
  }, []);

  useEffect(() => {
    if (!isHydrated.current) return;
    try { localStorage.setItem('riwayat_cart', JSON.stringify(cartItems)); }
    catch (e) { console.warn('Could not save cart', e); }
  }, [cartItems]);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const pid = product?.id ?? null;
      if (pid == null) return prev;
      const color = product.colorName ?? product.colorNames?.[0] ?? 'Standard';
      const existingIndex = prev.findIndex(it => it.id === pid && (it.colorName ?? 'Standard') === color);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex] = { ...copy[existingIndex], quantity: (Number(copy[existingIndex].quantity) || 1) + 1 };
        return copy;
      }
      const cartItem = { id: pid, name: product.name ?? '', price: Number(product.price ?? 0), image: product.image ?? '', colorName: color, quantity: 1 };
      return [...prev, cartItem];
    });
    setIsCartOpen(true);
    toast.success(`${product.name} added to bag`);
  };

  const handleRemoveFromCart = (index) => setCartItems(prev => { const copy = [...prev]; copy.splice(index, 1); return copy; });

  const handleProceedToCheckout = () => {
    if (auth && auth.currentUser) { setIsCartOpen(false); navigate('/checkout'); return; }
    toast('Please sign in to continue to checkout', { icon: '🔒' });
    setIsCartOpen(false);
    navigate('/login', { state: { from: '/checkout' } });
  };

  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const hideShell = ['/login', '/signup'].includes(pathname);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      {!hideShell && <Navbar cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/" element={<Home handleAddToCart={handleAddToCart} setActiveProduct={setActiveProduct} />} />
        <Route path="/shop" element={<Shop handleAddToCart={handleAddToCart} setActiveProduct={setActiveProduct} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} onComplete={() => { alert('Order Placed Successfully!'); setCartItems([]); }} />} />
        <Route path="/product/:slug" element={<ProductPage onAddToCart={handleAddToCart} />} />
      </Routes>

      {!hideShell && <Newsletter />}
      {!hideShell && <Footer />}

      {!hideShell && <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onRemove={handleRemoveFromCart} onCheckout={handleProceedToCheckout} />}
      {!hideShell && <ProductModal product={activeProduct} isOpen={!!activeProduct} onClose={() => setActiveProduct(null)} onAddToCart={handleAddToCart} />}
      <Toaster position="bottom-right" />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
