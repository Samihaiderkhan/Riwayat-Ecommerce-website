import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ASSET_MAP } from '../utils/assetMap';
import { PRODUCTS, TESTIMONIALS } from '../data/mockdata';

// small slug helper used for product urls
const slugify = (str = '') =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-]/g, '')
    .replace(/-+/g, '-');

const resolveImage = (img) => {
  if (!img) return '';
  return ASSET_MAP[img] || img;
};

export default function ProductPage({ onAddToCart }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => slugify(p.name) === slug);
  const [selectedTab, setSelectedTab] = useState('details');

  // ensure reviews array exists for display
  if (product && !product.reviews) {
    product.reviews = TESTIMONIALS.slice(0, 3);
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-40 text-center">
        <h2 className="text-3xl font-serif font-medium mb-4">Product not found</h2>
        <p className="text-gray-500 mb-8">We couldn't find that product. Try browsing the collection.</p>
        <button onClick={() => navigate('/shop')} className="px-6 py-3 bg-emerald-950 text-white rounded-full">View Collection</button>
      </div>
    );
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 bg-[#FDFBF7] min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div className="bg-stone-100 rounded-lg overflow-hidden"><img src={resolveImage(product.image)} alt={product.name} className="w-full h-full object-cover" /></div>
        <div>
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest mb-4 block">{product.category}</span>
          <h1 className="text-4xl font-serif font-medium mb-6 text-emerald-950">{product.name}</h1>

          {/* JSON-LD structured data for SEO */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "image": [resolveImage(product.image)],
            "description": product.description,
            "sku": `P-${product.id}`,
            "brand": {
              "@type": "Organization",
              "name": "RIWAYAT"
            },
            "offers": {
              "@type": "Offer",
              "url": window.location.href,
              "priceCurrency": "PKR",
              "price": product.price,
              "availability": "https://schema.org/InStock"
            }
          }) }} />

          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

          {/* Tabs: Details / Care / Reviews */}
          <div className="mb-6">
            <div className="flex gap-3 mb-4">
              {['Details','Care','Reviews'].map(tab => (
                <button key={tab} onClick={() => setSelectedTab(tab.toLowerCase())} className={`px-3 py-2 text-sm rounded ${selectedTab === tab.toLowerCase() ? 'bg-emerald-950 text-white' : 'bg-white border hover:bg-gray-50'}`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="bg-white p-6 rounded-lg border">
              {selectedTab === 'details' && (
                <div>
                  <h4 className="font-bold mb-3 text-sm text-gray-500 uppercase tracking-wider">Product Details</h4>
                  <p className="text-sm text-gray-700 mb-4">{product.description}</p>
                  <ul className="list-disc list-inside text-sm text-gray-600">{product.specs?.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              )}

              {selectedTab === 'care' && (
                <div>
                  <h4 className="font-bold mb-3 text-sm text-gray-500 uppercase tracking-wider">Care Instructions</h4>
                  <p className="text-sm text-gray-700 mb-4">Follow these guidelines to keep your piece looking its best.</p>
                  <ul className="list-disc list-inside text-sm text-gray-600">{(product.specs || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              )}

              {selectedTab === 'reviews' && (
                <div>
                  <h4 className="font-bold mb-3 text-sm text-gray-500 uppercase tracking-wider">Customer Reviews</h4>
                  {(product.reviews && product.reviews.length > 0) ? (
                    product.reviews.map((r, i) => (
                      <div key={i} className="mb-4">
                        <div className="flex items-center gap-3"><strong className="font-medium">{r.name}</strong><span className="text-xs text-gray-400">{r.location}</span></div>
                        <div className="text-sm text-gray-700 italic">"{r.text}"</div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No reviews yet. Be the first to review this product.</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8"><span className="text-3xl font-serif font-medium text-emerald-950">PKR {product.price.toLocaleString()}</span><button onClick={() => { onAddToCart && onAddToCart(product); }} className="ml-6 bg-emerald-950 text-white px-6 py-3 rounded-full font-medium">Add to Bag</button></div>

          <div className="mt-12">
            <h3 className="text-xl font-serif font-medium mb-6">You May Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map(r => (
                  <div key={r.id} className="bg-white p-3 rounded-lg shadow-sm">
                    <img src={resolveImage(r.image)} alt={r.name} className="w-full h-36 object-cover rounded" />
                    <div className="mt-3"><h4 className="font-medium text-sm">{r.name}</h4><span className="text-sm text-gray-500">PKR {r.price.toLocaleString()}</span></div>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
