import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { ASSET_MAP } from '../../utils/assetMap';

const resolveImage = (img) => ASSET_MAP[img] || img;

// Cart Drawer
const CartDrawer = ({ isOpen, onClose, cartItems = [], onRemove, onCheckout }) => {
  const safeCartItems = Array.isArray(cartItems) ? cartItems : [];
  const total = safeCartItems.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-60 backdrop-blur-sm transition-opacity" onClick={onClose} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FDFBF7] z-70 transform transition-transform duration-500 shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8 border-b border-stone-200 pb-6"><h2 className="text-3xl font-serif font-medium text-emerald-950">Your Bag</h2><button onClick={onClose}><X /></button></div>
          <div className="flex-1 overflow-y-auto space-y-8 pr-2">
            {safeCartItems.length === 0 ? <div className="text-center text-gray-400 mt-32"><ShoppingBag size={64} className="mx-auto mb-6 opacity-20" /><p className="font-serif text-xl">Your bag is empty.</p></div> : 
              safeCartItems.map((item, idx) => (
                <div key={idx} className="flex gap-5 animate-fade-in-up">
                  <img src={resolveImage(item.image)} alt={item.name} className="w-24 h-32 object-cover rounded-sm shadow-sm" />
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div><h3 className="font-serif text-lg text-gray-900 leading-tight mb-1">{item.name}</h3><p className="text-sm text-gray-500 mb-2 font-medium">{item.colorName || 'Standard'}</p></div>
                    <div className="flex justify-between items-end"><p className="text-emerald-900 font-bold">PKR {(item.price || 0).toLocaleString()}</p><button onClick={() => onRemove(idx)} className="text-gray-400 hover:text-red-700 transition-colors"><Trash2 size={18} /></button></div>
                  </div>
                </div>
              ))}
          </div>
          <div className="border-t border-stone-200 pt-8 mt-6">
            <div className="flex justify-between mb-4 text-xl font-serif text-emerald-950"><span>Subtotal</span><span>PKR {total.toLocaleString()}</span></div>
            <button onClick={onCheckout} disabled={safeCartItems.length === 0} className="w-full bg-emerald-950 text-white py-4 rounded-full font-medium tracking-wide hover:bg-emerald-900 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2">Proceed to Checkout <ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </>
  );
};
export default CartDrawer;