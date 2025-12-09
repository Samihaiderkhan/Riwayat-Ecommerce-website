import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { Plus, LogOut, Package, Image as ImageIcon } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  
  // State for the product form
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Pashmina',
    price: '',
    description: '',
    image: '', // URL of the image
    isNew: false,
    discount: 0
  });

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Add a new document with a generated id to the "products" collection
      await addDoc(collection(db, "products"), {
        ...newItem,
        price: Number(newItem.price), // Ensure price is a number
        discount: Number(newItem.discount),
        createdAt: new Date(),
        // Default mocked colors for now (you can add a complex color picker later)
        colors: ["#8B0000", "#1A1A1A", "#F5F5DC"], 
        colorNames: ["Maroon", "Black", "Cream"]
      });

      alert("Product Added Successfully!");
      // Reset form
      setNewItem({
        name: '', category: 'Pashmina', price: '', description: '', image: '', isNew: false, discount: 0
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error adding product. Check console details.");
    }
    
    setLoading(false);
  };

  // Subscribe to products collection and keep a local list
  useEffect(() => {
    try {
      const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
      const unsub = onSnapshot(q, (snap) => {
        const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setProducts(docs);
      }, (err) => {
        console.error('Products subscription error', err);
      });
      return () => unsub();
    } catch (err) {
      console.error('Could not subscribe to products', err);
    }
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10 bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-emerald-950 font-bold">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage your inventory</p>
          </div>
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-2 text-red-600 hover:text-red-800 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors font-medium"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Add Product Form */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-200">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-emerald-900 border-b border-stone-100 pb-4">
            <Plus size={20} /> Add New Product
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input 
                type="text" 
                placeholder="e.g. Royal Kashmiri Pashmina" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-emerald-900 focus:ring-1 focus:ring-emerald-900"
                value={newItem.name}
                onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                required
              />
            </div>

            {/* Category & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-emerald-900"
                  value={newItem.category}
                  onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                >
                  <option value="Pashmina">Pashmina</option>
                  <option value="Wool">Wool</option>
                  <option value="Heritage">Heritage</option>
                  <option value="Wedding">Wedding</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (PKR)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 14500" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-emerald-900"
                  value={newItem.price}
                  onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <ImageIcon size={16} /> Image URL
              </label>
              <input 
                type="text" 
                placeholder="https://images.unsplash.com/..." 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-emerald-900"
                value={newItem.image}
                onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                required
              />
              <p className="text-xs text-gray-400 mt-1">Paste a link from Unsplash or your uploaded assets.</p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                placeholder="Describe the product fabric, origin, and feel..." 
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-emerald-900"
                rows="4"
                value={newItem.description}
                onChange={(e) => setNewItem({...newItem, description: e.target.value})}
              ></textarea>
            </div>

            {/* Toggles */}
            <div className="flex gap-8 p-4 bg-gray-50 rounded-lg">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 text-emerald-900 rounded focus:ring-emerald-900"
                  checked={newItem.isNew}
                  onChange={(e) => setNewItem({...newItem, isNew: e.target.checked})}
                />
                <span className="text-sm font-medium text-gray-700">Mark as "New Arrival"</span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-950 text-white py-4 rounded-lg font-bold hover:bg-emerald-900 transition-all shadow-lg hover:shadow-emerald-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Publishing...</span>
              ) : (
                <>
                  <Package size={20} /> Publish Product
                </>
              )}
            </button>
          </form>
        </div>
        
        {/* Current Products */}
        <div className="mt-10">
          <h3 className="text-lg font-bold mb-4">Current Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-lg border border-stone-100 shadow-sm">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded mb-3" />
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{p.name}</h4>
                    <div className="text-xs text-gray-500">{p.category}</div>
                  </div>
                  <div className="text-emerald-900 font-bold">PKR {Number(p.price || 0).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;