import React, { useState } from 'react';
import ProductCard from '../components/ui/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/mockdata';

const Shop = ({ setActiveProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-40 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#FDFBF7]">
      <div className="flex flex-col items-center text-center mb-20 gap-8">
        <h2 className="text-4xl font-serif font-medium text-emerald-950">Curated Masterpieces</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {CATEGORIES.map(cat => (
            <button 
                key={cat} 
                onClick={() => setSelectedCategory(cat)} 
                className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all border ${
                    selectedCategory === cat 
                    ? 'bg-emerald-950 text-white border-emerald-950' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-emerald-800 hover:text-emerald-900'
                }`}
            >
                {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onOpen={setActiveProduct} />
        ))}
      </div>
    </div>
  );
};

export default Shop;