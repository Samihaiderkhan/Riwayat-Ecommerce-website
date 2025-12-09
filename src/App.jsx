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

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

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




// Product Modal
const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!isOpen || !product) return null;
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-xl w-full max-w-6xl max-h-[95vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row animate-scale-up">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white transition-all"><X size={24} /></button>
        <div className="w-full md:w-1/2 bg-stone-100 h-[400px] md:h-auto"><img src={resolveImage(product.image)} className="w-full h-full object-cover" alt={product.name} /></div>
        <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col bg-[#FDFBF7]">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-[0.2em] mb-4">{product.category} Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-emerald-950">{product.name}</h2>
          <p className="text-gray-600 mb-10 font-light text-lg leading-relaxed">{product.description}</p>
          <div className="mb-10"><h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-gray-500">Select Color: <span className="text-emerald-900">{product.colorNames?.[selectedColorIndex]}</span></h4><div className="flex gap-4">{product.colors && product.colors.map((color, index) => (<button key={index} onClick={() => setSelectedColorIndex(index)} className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${selectedColorIndex === index ? 'border-emerald-900 scale-110 shadow-md' : 'border-gray-200 hover:border-gray-300'}`} style={{ backgroundColor: color }}>{selectedColorIndex === index && <Check size={20} className={`text-white drop-shadow-md ${['#F5F5DC', '#D7CCC8'].includes(color) ? 'text-black' : ''}`} />}</button>))}</div></div>
          <div className="flex items-center justify-between border-t border-stone-200 pt-10 mt-auto"><div><span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Price</span><span className="text-3xl font-serif font-medium text-emerald-950">PKR {product.price?.toLocaleString()}</span></div><button onClick={() => { onAddToCart({ ...product, colorName: product.colorNames?.[selectedColorIndex] }); onClose(); }} className="bg-emerald-950 text-white px-10 py-4 rounded-full font-medium tracking-wide hover:bg-emerald-900 flex items-center gap-3 shadow-xl shadow-emerald-900/10 transition-all hover:scale-105">Add to Bag <ShoppingBag size={18} /></button></div>
        </div>
      </div>
    </div>
  );
};


// Newsletter
const Newsletter = () => (
  <section className="bg-emerald-950 py-24 px-6 text-white text-center relative overflow-hidden">
    <div className="max-w-2xl mx-auto relative z-10">
      <Leaf className="mx-auto mb-6 text-emerald-400" size={40} />
      <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Join the Heritage Circle</h2>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input type="email" placeholder="Enter your email" className="flex-1 px-8 py-4 rounded-full text-gray-900 focus:outline-none" />
        <button className="px-10 py-4 bg-emerald-700 rounded-full font-bold tracking-wide hover:bg-emerald-600 transition-colors shadow-lg">Subscribe</button>
      </div>
    </div>
  </section>
);

// --- 3. PAGES ---

const Hero = () => {
  const navigate = useNavigate();
  return (
    <header className="relative pt-40 pb-32 px-6 bg-[#FDFBF7] overflow-hidden">
      <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-3xl opacity-60 animate-pulse-slow" />
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-3xl opacity-60" />
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center animate-fade-in-up">
        <div className="max-w-4xl">
          <span className="inline-block py-1.5 px-5 rounded-full bg-white border border-stone-200 text-emerald-900 text-xs font-bold tracking-[0.2em] uppercase mb-8 shadow-sm">Est. 2025 • Pakistan</span>
          <h1 className="text-5xl md:text-8xl font-serif font-medium text-gray-900 mb-8 leading-[1.1] tracking-tight">Weaving <span className="italic text-emerald-900">Heritage</span> <br/> Into Every Thread.</h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto font-light font-serif">Experience the warmth of authentic craftsmanship.</p>
          <button onClick={() => navigate('/shop')} className="group bg-emerald-950 text-white px-12 py-5 rounded-full text-lg font-medium tracking-wide hover:bg-emerald-900 transition-all hover:shadow-2xl hover:shadow-emerald-900/20 flex items-center gap-3 mx-auto">
            View Collection <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
};




const Checkout = ({ cartItems, onComplete }) => {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
  const handleSubmit = (e) => { e.preventDefault(); onComplete(); navigate('/'); };

  return (
    <div className="max-w-7xl mx-auto px-6 py-40 grid grid-cols-1 lg:grid-cols-2 gap-20 bg-[#FDFBF7]">
      <div>
        <h2 className="text-4xl font-serif font-medium mb-10 text-emerald-950">Secure Checkout</h2>
        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="space-y-6"><input required type="text" placeholder="Full Name" className="w-full p-4 bg-white border border-stone-200 rounded-lg" /><input required type="text" placeholder="Address" className="w-full p-4 bg-white border border-stone-200 rounded-lg" /></div>
          <button type="submit" className="w-full bg-emerald-950 text-white py-5 rounded-full font-medium tracking-wide text-lg mt-8">Confirm Order - PKR {total.toLocaleString()}</button>
        </form>
      </div>
      <div className="bg-white p-10 rounded-2xl h-fit border border-stone-100 shadow-sm">
        <h3 className="font-serif text-2xl mb-8 text-emerald-950">Order Summary</h3>
        <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">{cartItems.map((item, idx) => (<div key={idx} className="flex justify-between items-center text-sm"><div className="flex items-center gap-4"><img src={item.image} className="w-16 h-20 rounded-sm object-cover" /><div><span className="block font-serif text-lg">{item.name}</span><span className="text-gray-500 font-medium">{item.colorName}</span></div></div><span className="font-bold text-emerald-900">PKR {item.price.toLocaleString()}</span></div>))}</div>
        <div className="border-t border-stone-100 pt-6 space-y-3"><div className="flex justify-between text-gray-600"><span>Subtotal</span><span>PKR {total.toLocaleString()}</span></div><div className="flex justify-between text-2xl font-serif text-emerald-950 mt-6 pt-6 border-t border-stone-100"><span>Total</span><span>PKR {total.toLocaleString()}</span></div></div>
      </div>
    </div>
  );
};



// --- APP CONTENT WRAPPER ---
const AppContent = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const navigate = useNavigate();

  // Load cart from localStorage
  const isHydrated = useRef(false);

  // Load cart from localStorage on mount and mark hydrated
  useEffect(() => {
    try {
      const raw = localStorage.getItem('riwayat_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // sanitize loaded items to a minimal serializable shape
          const sanitized = parsed.map(item => ({
            id: item?.id ?? null,
            name: item?.name ? String(item.name) : '',
            price: Number(item?.price ?? 0),
            image: item?.image ?? '',
            colorName: item?.colorName ?? item?.color ?? 'Standard',
            quantity: Number(item?.quantity ?? 1)
          })).filter(it => it.id !== null && it.name);
          setCartItems(sanitized);
        }
      }
    } catch (e) {
      console.warn('Could not parse cart from localStorage', e);
    } finally {
      // mark that initial load has completed so we don't accidentally overwrite stored cart
      isHydrated.current = true;
    }
  }, []);

  // Persist cart to localStorage whenever it changes AFTER hydration
  useEffect(() => {
    if (!isHydrated.current) return;
    try {
      // save only minimal, serializable fields
      const toSave = cartItems.map(({ id, name, price, image, colorName, quantity }) => ({ id, name, price, image, colorName, quantity }));
      localStorage.setItem('riwayat_cart', JSON.stringify(toSave));
    } catch (e) {
      console.warn('Could not save cart to localStorage', e);
    }
  }, [cartItems]);

  // add item to cart — store minimal shape and merge quantities for same product+color
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const pid = product?.id ?? null;
      if (pid == null) return prev;

      const color = product.colorName ?? product.colorNames?.[0] ?? 'Standard';
      const existingIndex = prev.findIndex(it => it.id === pid && (it.colorName ?? 'Standard') === color);

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex] = {
          ...copy[existingIndex],
          quantity: (Number(copy[existingIndex].quantity) || 1) + 1
        };
        return copy;
      }

      const cartItem = {
        id: pid,
        name: product.name ?? '',
        price: Number(product.price ?? 0),
        image: product.image ?? '',
        colorName: color,
        quantity: 1
      };
      return [...prev, cartItem];
    });
    setIsCartOpen(true);
    toast.success(`${product.name} added to bag`);
  };
  const handleRemoveFromCart = (index) => { setCartItems(prev => { const newCart = [...prev]; newCart.splice(index, 1); return newCart; }); };

  // Proceed to checkout: require authentication
  const handleProceedToCheckout = () => {
    if (auth && auth.currentUser) {
      setIsCartOpen(false);
      navigate('/checkout');
      return;
    }
    // Not authenticated — prompt and redirect to login with return state
    toast('Please sign in to continue to checkout', { icon: '🔒' });
    setIsCartOpen(false);
    navigate('/login', { state: { from: '/checkout' } });
  };

  // Helper for scroll to top
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // Decide whether to show the main site shell (navbar/footer/etc)
  const hideShell = ['/login', '/signup'].includes(pathname);

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
      {!hideShell && <Navbar cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/" element={<Home setActiveProduct={setActiveProduct} handleAddToCart={handleAddToCart} />} />
        <Route path="/shop" element={<Shop setActiveProduct={setActiveProduct} handleAddToCart={handleAddToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} onComplete={() => { alert('Order Placed Successfully!'); setCartItems([]); }} />} />
        <Route path="/product/:slug" element={<Product onAddToCart={handleAddToCart} />} />
      </Routes>

      {!hideShell && <Newsletter />}
      {!hideShell && <Footer />}

      {!hideShell && <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onRemove={handleRemoveFromCart} onCheckout={handleProceedToCheckout} />}
      {!hideShell && <ProductModal product={activeProduct} isOpen={!!activeProduct} onClose={() => setActiveProduct(null)} onAddToCart={handleAddToCart} />}
      <Toaster position="bottom-right" />
    </div>
  );
};

// ProtectedRoute: simple wrapper that redirects unauthenticated users to /login
const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub && unsub();
  }, []);

  if (loading) return null; // or a loader
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// --- ROOT APP ---
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}