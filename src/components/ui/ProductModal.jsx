import React, { useState } from 'react';
import { X, Check, ShoppingBag } from 'lucide-react';
import { ASSET_MAP } from '../../utils/assetMap';

const resolveImage = (img) => ASSET_MAP[img] || img;

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!isOpen || !product) return null;
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-xl w-full max-w-6xl max-h-[95vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white transition-all"><X size={24} /></button>
        <div className="w-full md:w-1/2 bg-stone-100 h-[400px] md:h-auto">
            <img src={resolveImage(product.image)} className="w-full h-full object-cover" alt={product.name} />
        </div>
        <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col bg-[#FDFBF7]">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-[0.2em] mb-4">{product.category} Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-emerald-950">{product.name}</h2>
          <p className="text-gray-600 mb-10 font-light text-lg leading-relaxed">{product.description}</p>
          
          <div className="mb-10">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-5 text-gray-500">
                Select Color: <span className="text-emerald-900">{product.colorNames[selectedColorIndex]}</span>
            </h4>
            <div className="flex gap-4">
              {product.colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColorIndex(index)}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${selectedColorIndex === index ? 'border-emerald-900 scale-110 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                  style={{ backgroundColor: color }}
                >
                  {selectedColorIndex === index && <Check size={20} className={`text-white drop-shadow-md ${['#F5F5DC', '#D7CCC8'].includes(color) ? 'text-black' : ''}`} />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-10">
              {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-emerald-800 rounded-full"></div> {spec}
                  </div>
              ))}
          </div>

          <div className="flex items-center justify-between border-t border-stone-200 pt-10 mt-auto">
            <div>
                <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Price</span>
                <span className="text-3xl font-serif font-medium text-emerald-950">PKR {product.price.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => {
                onAddToCart({ ...product, colorName: product.colorNames[selectedColorIndex] });
                onClose();
              }}
              className="bg-emerald-950 text-white px-10 py-4 rounded-full font-medium tracking-wide hover:bg-emerald-900 flex items-center gap-3 shadow-xl shadow-emerald-900/10 transition-all hover:scale-105"
            >
              Add to Bag <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;