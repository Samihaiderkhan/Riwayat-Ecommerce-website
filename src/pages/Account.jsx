import React, { useEffect, useState } from 'react';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';

const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(auth?.currentUser || null);
    // subscribe to auth state changes to react when user logs out elsewhere
    try {
      const unsub = auth?.onAuthStateChanged?.((u) => setUser(u || null));
      return () => unsub && unsub();
    } catch (e) {
      // noop
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FBF9] px-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md text-center">
          <h2 className="text-2xl font-semibold mb-4">You're not signed in</h2>
          <p className="text-sm text-gray-500 mb-6">Please sign in to access your account and orders.</p>
          <button onClick={() => navigate('/login')} className="px-6 py-3 bg-emerald-900 text-white rounded-lg font-medium">Sign in</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FBF9] py-16 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <aside className="bg-white p-6 rounded-2xl shadow-md border border-stone-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-2xl font-bold text-emerald-800">{(user.email || 'U').charAt(0).toUpperCase()}</div>
            <div>
              <div className="font-medium">{user.displayName || user.email}</div>
              <div className="text-xs text-gray-500">Member</div>
            </div>
          </div>
          <div className="mt-6 space-y-3">
            <button onClick={() => navigate('/account')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50">Profile</button>
            <button onClick={() => navigate('/orders')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50">Orders</button>
            <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-lg text-red-600 hover:bg-red-50">Logout</button>
          </div>
        </aside>

        <main className="md:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-stone-100 mb-6">
            <h2 className="text-xl font-semibold mb-2">Account Overview</h2>
            <p className="text-sm text-gray-600">Email: <span className="font-medium">{user.email}</span></p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-stone-100">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <p className="text-sm text-gray-500">You have no orders yet.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Account;
