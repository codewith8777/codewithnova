
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Terminal, Lock, Mail, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const user = await signIn(email, password);
      if (user) {
        navigate('/admin');
      }
    } catch (err) {
      // Error handled in context (alert)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-nova-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="bg-nova-card border border-white/10 p-8 rounded-2xl shadow-2xl w-full max-w-md backdrop-blur-md">
        <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-white/5 rounded-xl mb-4 border border-white/10">
                <ShieldCheck className="w-8 h-8 text-nova-primary" />
            </div>
          <h2 className="text-2xl font-bold text-white">Admin Access</h2>
          <p className="text-gray-400 text-sm mt-2">Restricted area for content management.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
              Admin Email
            </label>
            <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                <input
                id="email"
                type="email"
                required
                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:ring-2 focus:ring-nova-primary focus:border-transparent outline-none transition-all"
                placeholder="manager@codenova.tech"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2">
              Password
            </label>
            <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                <input
                id="password"
                type="password"
                required
                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-600 focus:ring-2 focus:ring-nova-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-nova-primary hover:bg-nova-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nova-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-6"
          >
            {isLoading ? 'Authenticating...' : 'Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
