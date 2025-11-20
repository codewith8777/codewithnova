
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Terminal, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path 
    ? "text-nova-primary font-semibold border-b-2 border-nova-primary" 
    : "text-gray-400 hover:text-white transition-colors";

  return (
    <nav className="fixed top-0 w-full z-50 bg-nova-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-br from-nova-primary to-nova-secondary rounded-lg group-hover:rotate-12 transition-transform duration-300">
                <Terminal className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                CODE NOVA
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className={`px-3 py-2 text-sm ${isActive('/')}`}>Home</Link>
              <Link to="/gallery" className={`px-3 py-2 text-sm ${isActive('/gallery')}`}>Showcase</Link>
              {user && user.role === 'admin' && (
                <Link to="/admin" className={`px-3 py-2 text-sm ${isActive('/admin')}`}>
                  Admin Panel
                </Link>
              )}
            </div>
          </div>

          {/* Desktop Auth Button */}
          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="flex items-center gap-2 hover:bg-white/5 p-1 pr-3 rounded-full transition-colors" title="Edit Profile">
                  <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full ring-2 ring-nova-primary" />
                  <span className="text-sm text-gray-300">{user.displayName}</span>
                </Link>
                <button 
                  onClick={signOut}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              /* Hidden Login Link - To login, type /login in URL manually */
              <div className="w-8"></div> 
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-nova-card border-b border-white/5">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/gallery" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsOpen(false)}>Showcase</Link>
            {user && user.role === 'admin' && (
              <Link to="/admin" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsOpen(false)}>Admin Panel</Link>
            )}
            {user && (
               <>
                <Link to="/profile" className="text-nova-primary block px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsOpen(false)}>My Profile</Link>
                <button 
                onClick={() => { signOut(); setIsOpen(false); }}
                className="text-left w-full text-red-400 block px-3 py-2 rounded-md text-base font-medium"
                >
                Sign Out
                </button>
               </>
            )}
            {/* Login link hidden on mobile too */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
