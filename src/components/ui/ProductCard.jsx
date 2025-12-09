import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ASSET_MAP } from '../../utils/assetMap';

const resolveImage = (img) => ASSET_MAP[img] || img;

const slugify = (str = '') =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-]/g, '')
    .replace(/-+/g, '-');

const ProductCard = ({ product, onOpen, onQuickAdd }) => {
  const navigate = useNavigate();
  return (
  <div 
    onClick={() => onOpen(product)}
    className="group relative bg-white rounded-sm overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-stone-100"
  >
    <div className="relative aspect-3/4 bg-stone-100 overflow-hidden">
      <img 
        src={resolveImage(product.image)} 
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-950 shadow-sm">
        {product.category}
      </div>
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="flex gap-4 items-center">
          <button onClick={(e) => { e.stopPropagation(); onQuickAdd && onQuickAdd(product); }} className="bg-emerald-950 text-white px-4 py-2 rounded-full font-medium tracking-wide hover:bg-emerald-900 transition-all">Add</button>
          <span className="bg-white text-emerald-950 px-6 py-2 rounded-full font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">Quick View</span>
        </div>
      </div>
    </div>
    <div className="p-6 text-center">
      <h3 onClick={(e) => { e.stopPropagation(); navigate(`/product/${slugify(product.name)}`); }} className="font-serif text-2xl text-gray-900 mb-2 cursor-pointer hover:text-emerald-800">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-3 tracking-wide">{product.colors.length} Colors Available</p>
      <span className="font-bold text-emerald-900 text-lg">PKR {product.price.toLocaleString()}</span>
    </div>
  </div>
  );
};

export default ProductCard;