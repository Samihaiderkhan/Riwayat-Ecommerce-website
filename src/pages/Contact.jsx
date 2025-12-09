import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Contact = () => (
  <div className="max-w-7xl mx-auto px-6 py-40 bg-[#FDFBF7]">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div>
        <h2 className="text-5xl font-serif font-medium text-emerald-950 mb-8">Get in Touch</h2>
        <div className="space-y-8">
          <div className="flex items-center gap-6 group"><div className="bg-white border border-stone-200 p-4 rounded-full text-emerald-900 group-hover:scale-110 transition-transform"><Phone size={24} /></div><div><h4 className="font-bold uppercase tracking-wide text-xs text-gray-400 mb-1">Phone</h4><p className="text-xl font-serif text-emerald-950">+92 3499272290</p></div></div>
          <div className="flex items-center gap-6 group"><div className="bg-white border border-stone-200 p-4 rounded-full text-emerald-900 group-hover:scale-110 transition-transform"><Mail size={24} /></div><div><h4 className="font-bold uppercase tracking-wide text-xs text-gray-400 mb-1">Email</h4><p className="text-xl font-serif text-emerald-950">samiullahsamikhan290@gmail.com</p></div></div>
        </div>
      </div>
      <form className="bg-white p-10 rounded-3xl shadow-xl shadow-stone-200/50 border border-stone-100">
        <div className="space-y-6"><input type="text" placeholder="Your Name" className="w-full p-5 bg-[#FDFBF7] rounded-xl border border-transparent outline-none" /><input type="email" placeholder="Email Address" className="w-full p-5 bg-[#FDFBF7] rounded-xl border border-transparent outline-none" /><textarea rows="5" placeholder="How can we help?" className="w-full p-5 bg-[#FDFBF7] rounded-xl border border-transparent outline-none"></textarea><button className="w-full bg-emerald-950 text-white py-5 rounded-xl font-bold tracking-wide hover:bg-emerald-900 transition-all shadow-lg hover:shadow-emerald-900/20">Send Message</button></div>
      </form>
    </div>
  </div>
);

export default Contact;