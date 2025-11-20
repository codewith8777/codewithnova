import React from 'react';
import { Instagram, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Code Nova</h3>
            <p className="text-gray-500 text-sm mt-2">Designing the digital future, one template at a time.</p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://www.instagram.com/codenova__696?igsh=MXNlcWIyY3M5aWhqZw==" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-nova-secondary transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 flex justify-center items-center gap-2 text-gray-600 text-sm">
          <span>&copy; {new Date().getFullYear()} Code Nova. All rights reserved.</span>
          {/* Secret Admin Backdoor: Hidden lock icon, visible only on hover */}
          <Link to="/login" className="opacity-10 hover:opacity-100 hover:text-nova-primary transition-all p-1" title="Admin Access">
            <Lock className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;