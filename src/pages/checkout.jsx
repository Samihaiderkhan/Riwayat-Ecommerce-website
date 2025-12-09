import React from 'react';
import { MapPin, CreditCard } from 'lucide-react';

const CheckoutPage = ({ cartItems, onComplete }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-40 grid grid-cols-1 lg:grid-cols-2 gap-20 bg-[#FDFBF7]">
      <div>
        <h2 className="text-4xl font-serif font-medium mb-10 text-emerald-950">Secure Checkout</h2>
        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
          
          <div className="space-y-6">
            <h3 className="font-medium text-xl flex items-center gap-3 text-gray-900 border-b border-stone-200 pb-4"><MapPin size={20} /> Shipping Details</h3>
            <div className="grid grid-cols-2 gap-6">
              <input required type="text" placeholder="First Name" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
              <input required type="text" placeholder="Last Name" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
            </div>
            <input required type="email" placeholder="Email Address" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
            <input required type="text" placeholder="Street Address" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
            <div className="grid grid-cols-2 gap-6">
              <input required type="text" placeholder="City" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
              <input required type="text" placeholder="Postal Code" className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-emerald-800 transition-colors" />
            </div>
          </div>

          <div className="space-y-6 pt-6">
            <h3 className="font-medium text-xl flex items-center gap-3 text-gray-900 border-b border-stone-200 pb-4"><CreditCard size={20} /> Payment Method</h3>
            <label className="border border-emerald-500 bg-emerald-50/50 p-6 rounded-xl flex items-center gap-4 cursor-pointer">
              <div className="w-5 h-5 rounded-full bg-emerald-800 border-4 border-white shadow-sm"></div>
              <span className="font-medium text-emerald-900">Cash on Delivery (COD)</span>
            </label>
            <label className="border border-stone-200 bg-white p-6 rounded-xl flex items-center gap-4 opacity-60 cursor-not-allowed">
              <div className="w-5 h-5 rounded-full border-2 border-stone-300"></div>
              <span className="text-gray-500">Credit Card (Unavailable)</span>
            </label>
          </div>

          <button type="submit" className="w-full bg-emerald-950 text-white py-5 rounded-full font-medium tracking-wide text-lg hover:bg-emerald-900 transition-transform active:scale-[0.98] mt-8 shadow-xl shadow-emerald-900/10">
            Confirm Order - PKR {total.toLocaleString()}
          </button>
        </form>
      </div>

      <div className="bg-white p-10 rounded-2xl h-fit border border-stone-100 shadow-sm">
        <h3 className="font-serif text-2xl mb-8 text-emerald-950">Order Summary</h3>
        <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
          {cartItems.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-4">
                <img src={item.image} className="w-16 h-20 rounded-sm object-cover" alt={item.name} />
                <div>
                    <span className="block font-serif text-lg">{item.name}</span>
                    <span className="text-gray-500 font-medium">{item.colorName}</span>
                </div>
              </div>
              <span className="font-bold text-emerald-900">PKR {item.price.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-stone-100 pt-6 space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span className="text-emerald-700 font-medium">Free</span>
          </div>
          <div className="flex justify-between text-2xl font-serif text-emerald-950 mt-6 pt-6 border-t border-stone-100">
            <span>Total</span>
            <span>PKR {total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;