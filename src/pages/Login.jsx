import React, { useState } from 'react';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || '/account';
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Signed in successfully');
      navigate(returnTo);
    } catch (err) {
      console.error("Login Error:", err);
      const msg = err?.code || err?.message || 'Failed to sign in. Please check your credentials.';
      setError(msg);
      toast.error('Sign in failed');
    }
    setLoading(false);
  };

  const handleForgot = async () => {
    if (!email) return toast('Enter your email to reset password');
    try {
      const { sendPasswordResetEmail } = await import('firebase/auth');
      await sendPasswordResetEmail(auth, email);
      toast.success('Password reset email sent');
    } catch (err) {
      console.error(err);
      toast.error('Could not send reset email');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] px-4">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border border-stone-100">
        <h2 className="text-3xl font-serif text-emerald-950 mb-2 text-center">Admin Access</h2>
        <p className="text-gray-500 text-center mb-8">Sign in to manage your store.</p>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              required
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-emerald-900 transition-all"
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
              required
              className="w-full p-3 border border-stone-200 rounded-lg focus:outline-emerald-900 transition-all"
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
            />
              <button type="button" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-2 text-sm text-gray-500">{showPassword ? 'Hide' : 'Show'}</button>
            </div>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-emerald-950 text-white py-3.5 rounded-lg font-bold hover:bg-emerald-900 transition-all disabled:opacity-70"
          >
            {loading ? 'Signing In...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Need an account?{' '}
          <Link to="/signup" className="text-emerald-800 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
        <div className="mt-4 text-center">
          <button onClick={handleForgot} className="text-sm text-emerald-700 hover:underline">Forgot password?</button>
        </div>
      </div>
    </div>
  );
};

export default Login;