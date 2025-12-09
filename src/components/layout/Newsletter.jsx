import React from 'react';
import { Leaf } from 'lucide-react';

const Newsletter = () => (
  <section className="bg-emerald-950 py-24 px-6 text-white text-center relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/woven.png')]"></div>
    <div className="max-w-2xl mx-auto relative z-10">
      <Leaf className="mx-auto mb-6 text-emerald-400" size={40} />
      <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">Join the Heritage Circle</h2>
      <p className="text-emerald-200 mb-10 text-lg font-light">
        Subscribe to receive exclusive access to new drops, artisan stories, and cultural heritage news.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="flex-1 px-8 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-emerald-800" 
        />
        <button className="px-10 py-4 bg-emerald-700 rounded-full font-bold tracking-wide hover:bg-emerald-600 transition-colors shadow-lg">
          Subscribe
        </button>
      </div>
    </div>
  </section>
);

export default Newsletter;