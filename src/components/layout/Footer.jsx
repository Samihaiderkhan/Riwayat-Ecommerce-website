import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-[#0D2018] py-24 text-white/80 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-4xl font-serif font-medium mb-8 text-white tracking-wider">RIWAYAT.</h3>
        <p className="max-w-sm leading-relaxed font-light text-white/60">Preserving the dying art of hand-loom weaving in Pakistan. Every purchase supports a family of artisans.</p>
      </div>
      <div>
        <h4 className="font-bold mb-8 text-white uppercase tracking-[0.2em] text-xs">Explore</h4>
        <ul className="space-y-4 text-sm font-light">
          <li><Link to="/shop" className="hover:text-emerald-400 transition-colors">Collection</Link></li>
          <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Our Story</Link></li>
          <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-8 text-white uppercase tracking-[0.2em] text-xs">Connect</h4>
        <div className="flex gap-6">
          <a href="#" className="hover:text-emerald-400 transition-colors"><Instagram /></a>
          <a href="#" className="hover:text-emerald-400 transition-colors"><Facebook /></a>
          <a href="#" className="hover:text-emerald-400 transition-colors"><Mail /></a>
        </div>
        <p className="mt-8 text-xs text-white/40">© 2025 Riwayat Pakistan.</p>
      </div>
    </div>
  </footer>
);
export default Footer
