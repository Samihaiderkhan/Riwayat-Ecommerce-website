import React, { useState } from 'react';
import { auth } from '../lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || '/account';

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) return setError("Passwords do not match");

    setLoading(true);
    setError('');

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success('Account created and signed in');
      navigate(returnTo);
    } catch (err) {
      console.error("Signup Error:", err);
      setError(err.message || "Failed to create account.");
      toast.error('Signup failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] px-4">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border border-stone-100">
        <h2 className="text-3xl font-serif text-emerald-950 mb-2 text-center">Create Account</h2>
        <p className="text-gray-500 text-center mb-8">Register new admin access.</p>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-100">{error}</div>}

        <form onSubmit={handleSignup} className="space-y-5">
          <input 
            type="email" placeholder="Email" required
            className="w-full p-3 border border-stone-200 rounded-lg focus:outline-emerald-900"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" required
            className="w-full p-3 border border-stone-200 rounded-lg focus:outline-emerald-900"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <input 
            type="password" placeholder="Confirm Password" required
            className="w-full p-3 border border-stone-200 rounded-lg focus:outline-emerald-900"
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button 
            type="submit" disabled={loading}
            className="w-full bg-emerald-950 text-white py-3.5 rounded-lg font-bold hover:bg-emerald-900 disabled:opacity-70"
          >
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Have an account? <Link to="/login" className="text-emerald-800 font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;