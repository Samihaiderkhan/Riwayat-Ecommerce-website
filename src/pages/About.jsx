import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

const AboutSection = () => (
  <section className="py-32 px-6 bg-white">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/2 relative">
            <div className="absolute top--20px left--20px w-full h-full border-2 border-emerald-900/10 rounded-lg"></div>
            <img src="https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=1200&auto=format&fit=crop" className="w-full h-[600px] object-cover rounded-lg shadow-2xl relative z-10" alt="Loom" />
        </div>
        <div className="w-full md:w-1/2">
            <span className="text-emerald-800 font-bold tracking-widest text-xs uppercase mb-4 block">Our Heritage</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-emerald-950 mb-8 leading-tight">Preserving Culture,<br/>Thread by Thread.</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-light">
            <p>
                <span className="font-bold text-emerald-900">RIWAYAT</span> was born from a desire to keep the ancient traditions of Pakistani craftsmanship alive. We travel to the remote valleys of Swat, the bustling streets of Lahore, and the deserts of Sindh to partner directly with artisan families.
            </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
                <div><ShieldCheck className="text-emerald-900 mb-3" size={32} /><h4 className="font-serif text-xl mb-1">Authentic</h4><p className="text-sm text-gray-500">100% locally sourced natural fibers.</p></div>
                <div><Heart className="text-emerald-900 mb-3" size={32} /><h4 className="font-serif text-xl mb-1">Ethical</h4><p className="text-sm text-gray-500">Fair wages for every artisan.</p></div>
            </div>
        </div>
    </div>
  </section>
);
const About = () => <div className="pt-20"><AboutSection /></div>;

export default About;