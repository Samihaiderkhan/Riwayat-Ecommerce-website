import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/ui/Hero';
import ProductCard from '../components/ui/ProductCard';
import AboutSection from './About';
import { Quote, Star } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../data/mockdata';


const Home = ({ setActiveProduct, handleAddToCart }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FDFBF7]">
      <Hero />
      <section className="py-32 px-6 max-w-7xl mx-auto">
         <div className="text-center mb-20">
              <span className="text-emerald-800 font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Selected For You</span>
              <h2 className="text-4xl font-serif font-medium text-emerald-950">Featured Collection</h2>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {PRODUCTS.slice(0, 3).map(product => (
              <ProductCard key={product.id} product={product} onOpen={setActiveProduct} onQuickAdd={handleAddToCart} />
            ))}
         </div>
         <div className="text-center mt-16">
           <button onClick={() => navigate('/shop')} className="inline-block border-b border-emerald-950 pb-1 text-emerald-950 font-medium tracking-widest hover:text-emerald-700 hover:border-emerald-700 transition-colors">VIEW ALL PRODUCTS</button>
         </div>
      </section>
      <AboutSection />
      <section className="bg-white py-32 px-6 border-t border-stone-100">
        <div className="max-w-7xl mx-auto text-center mb-20"><h2 className="text-4xl font-serif font-medium text-emerald-950">Voices of Heritage</h2></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#FDFBF7] p-10 rounded-xl relative hover:-translate-y-2 transition-transform duration-500">
              <Quote className="absolute top-8 right-8 text-emerald-900/10" size={64} />
              <div className="flex text-yellow-600 mb-6">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} />)}</div>
              <p className="text-gray-700 italic mb-8 font-serif text-lg leading-relaxed">"{t.text}"</p>
              <div><h4 className="font-bold text-emerald-950 uppercase tracking-wider text-sm">{t.name}</h4><span className="text-xs text-gray-500 font-medium">{t.location}</span></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Home;