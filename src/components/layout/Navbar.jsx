import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Instagram, Facebook, Mail, Search } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { PRODUCTS } from '../../data/mockdata';

// small slugify helper (used by search)
const slugify = (str = '') =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-]/g, '')
    .replace(/-+/g, '-');

// Navbar
const Navbar = ({ cartCount, onCartClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;
  const navLinks = [{ name: 'Home', path: '/' }, { name: 'Collection', path: '/shop' }, { name: 'Our Story', path: '/about' }, { name: 'Contact', path: '/contact' }];

  return (
    <>
      {/* Announcement Bar */}
      <div className="fixed top-0 left-0 right-0 z-60 bg-black text-white text-xs h-9 flex items-center justify-center">Free Shipping on all orders within Pakistan | International Shipping Available</div>

      <nav className={`fixed top-9 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${isScrolled && !isMobileMenuOpen ? 'bg-[#FDFBF7]/80 backdrop-blur-md border-stone-200 py-3 shadow-sm' : 'bg-transparent border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-emerald-950 p-1 active:scale-95 transform" onClick={(e) => { e.stopPropagation(); setIsMobileMenuOpen(true); }}><Menu strokeWidth={1.5} size={28} /></button>
            <div className="cursor-pointer" onClick={() => handleNav('/')}><span className={`font-serif font-black tracking-widest transition-all duration-300 ${isScrolled ? 'text-2xl text-emerald-950' : 'text-3xl text-emerald-950'}`}>RIWAYAT.</span></div>
          </div>
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className={`text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 relative group ${isActive(link.path) ? 'text-emerald-900' : 'text-gray-500 hover:text-emerald-900'}`}>{link.name}<span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-emerald-900 transform transition-transform duration-300 origin-left ${isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} /></Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => { setIsSearchOpen(true); }} aria-label="Open search" title="Search" className={`p-2 rounded-full transition-all duration-300 ${isScrolled ? 'hover:bg-emerald-50' : 'bg-white/50 backdrop-blur-sm hover:bg-white'}`}>
              <Search className="w-5 h-5 text-emerald-950" strokeWidth={1.5} />
            </button>
            <button onClick={onCartClick} aria-label="Open cart" title="Cart" className={`relative group p-2 rounded-full transition-all duration-300 ${isScrolled ? 'hover:bg-emerald-50' : 'bg-white/50 backdrop-blur-sm hover:bg-white'}`}>
              <ShoppingBag className="w-5 h-5 text-emerald-950" strokeWidth={1.5} />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-700 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full animate-bounce shadow-md">{cartCount}</span>}
            </button>
            {/* Auth links beside cart (desktop) */}
            <div className="hidden md:flex items-center gap-3 ml-2">
              <Link to="/login" className="text-sm text-gray-700 hover:text-emerald-900 transition-colors">Login</Link>
              <Link to="/signup" className="text-sm font-semibold bg-emerald-950 text-white px-3 py-2 rounded-full hover:bg-emerald-900 transition-colors">Sign Up</Link>
            </div>
          </div>
        </div>
      </nav>
      <div className={`fixed inset-0 z-60 bg-emerald-950/20 backdrop-blur-sm transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)} />
      <div className={`fixed top-0 left-0 bottom-0 z-70 w-[85%] max-w-[320px] bg-[#FDFBF7]/85 backdrop-blur-xl border-r border-white/40 shadow-2xl transform transition-transform duration-500 cubic-bezier(0.33, 1, 0.68, 1) ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-col h-full p-8 relative overflow-hidden">
            <div className="absolute top-[-10%] right-[-30%] w-64 h-64 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
            <div className="flex justify-between items-center mb-12 relative z-10"><span className="text-2xl font-serif font-black text-emerald-950 tracking-widest">RIWAYAT.</span><button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-full hover:bg-black/5 text-emerald-950 transition-colors"><X size={28} strokeWidth={1.5} /></button></div>
            <div className="flex flex-col gap-6 relative z-10">
                {navLinks.map((link, idx) => (
                    <button key={link.path} onClick={() => handleNav(link.path)} className="text-left group flex items-center gap-4" style={{ transitionDelay: `${idx * 50}ms` }}><span className={`text-3xl font-serif transition-colors duration-300 ${isActive(link.path) ? 'text-emerald-800 font-medium italic' : 'text-gray-800 hover:text-emerald-800'}`}>{link.name}</span></button>
                ))}
            </div>
            {/* Mobile auth links */}
            <div className="flex flex-col gap-3 mt-6 relative z-10">
              <button onClick={() => { handleNav('/login'); }} className="text-left text-lg font-medium text-gray-700 hover:text-emerald-800">Login</button>
              <button onClick={() => { handleNav('/signup'); }} className="text-left text-lg font-semibold bg-emerald-950 text-white px-4 py-2 rounded-full w-max">Sign Up</button>
            </div>
            <div className="mt-auto relative z-10"><div className="flex gap-6 mb-8 text-emerald-900/60"><Instagram size={20} /><Facebook size={20} /><Mail size={20} /></div><div className="text-xs font-bold uppercase tracking-widest text-gray-400">© 2025 Riwayat Pakistan</div></div>
        </div>
      </div>

      {/* Search Overlay (full-screen, transparent) */}
      <div className={`fixed inset-0 z-80 transition-opacity ${isSearchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/30" onClick={() => setIsSearchOpen(false)} />
        <div className="relative h-full w-full flex flex-col items-center justify-start pt-24 px-6">
          <div className="w-full max-w-3xl">
            <div className="flex items-center justify-between mb-6">
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const q = searchQuery.trim().toLowerCase();
                    const first = PRODUCTS.find(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
                    if (first) {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                      navigate(`/product/${slugify(first.name)}`);
                    }
                  }
                }}
                placeholder="Search products, materials, collections..."
                className="w-full p-5 text-lg md:text-xl bg-white/90 rounded-full shadow-lg border border-white/70"
              />
              <button onClick={() => setIsSearchOpen(false)} className="ml-4 p-2 rounded-full bg-white/80 shadow hover:bg-white"><X /></button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto bg-transparent">
              {searchQuery.trim() === '' ? (
                <p className="text-sm text-white/90">Try searching for "Pashmina", "Wool", "Velvet"...</p>
              ) : (
                (() => {
                  const q = searchQuery.trim().toLowerCase();
                  const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)).slice(0, 12);
                  return results.length === 0 ? (
                    <p className="text-sm text-white/90">No results found.</p>
                  ) : (
                    <ul className="space-y-3">
                      {results.map(r => (
                        <li key={r.id}>
                          <button
                            onClick={() => { setIsSearchOpen(false); setSearchQuery(''); navigate(`/product/${slugify(r.name)}`); }}
                            className="w-full text-left flex items-center gap-4 p-3 rounded-md hover:bg-white/10 transition-colors"
                          >
                            <img src={r.image} alt={r.name} className="w-16 h-16 object-cover rounded" />
                            <div>
                              <div className="font-medium text-white/95 text-base">{r.name}</div>
                              <div className="text-xs text-white/70">{r.category} • PKR {r.price.toLocaleString()}</div>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;