import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = ({ onShopNow }) => (
  <header className="relative pt-40 pb-32 px-6 bg-[#FDFBF7] overflow-hidden">
    <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-3xl opacity-60" />
    <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-3xl opacity-60" />

    <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
      <div className="max-w-4xl">
        <span className="inline-block py-1.5 px-5 rounded-full bg-white border border-stone-200 text-emerald-900 text-xs font-bold tracking-[0.2em] uppercase mb-8 shadow-sm">
          Est. 2025 • Pakistan
        </span>
        <h1 className="text-5xl md:text-8xl font-serif font-medium text-gray-900 mb-8 leading-[1.1] tracking-tight">
          Weaving <span className="italic text-emerald-900">Heritage</span> <br/>
          Into Every Thread.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto font-light font-serif">
          Experience the warmth of authentic craftsmanship. Hand-loomed treasures from the valleys of Swat to the World.
        </p>
        <button onClick={onShopNow} className="group bg-emerald-950 text-white px-12 py-5 rounded-full text-lg font-medium tracking-wide hover:bg-emerald-900 transition-all hover:shadow-2xl hover:shadow-emerald-900/20 flex items-center gap-3 mx-auto">
          View Collection 
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </header>
);

export default Hero;