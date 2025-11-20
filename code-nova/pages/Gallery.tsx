import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TemplateService } from '../services/mockBackend';
import { Template } from '../types';
import { Instagram, Eye, Search } from 'lucide-react';

const Gallery = () => {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filter, setFilter] = useState('');

  // Specific Instagram URL provided by user
  const INSTAGRAM_URL = 'https://www.instagram.com/codenova__696?igsh=MXNlcWIyY3M5aWhqZw==';

  useEffect(() => {
    // In a real app, this might be an async fetch
    setTemplates(TemplateService.getAll());
  }, []);

  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(filter.toLowerCase()) || 
    t.category?.toLowerCase().includes(filter.toLowerCase())
  );

  const handleContact = () => {
    // Opens the Instagram profile directly
    window.open(INSTAGRAM_URL, '_blank');
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Project Showcase</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore my latest digital architecture. Interested in a template? Contact me directly on Instagram.
          </p>
          
          {/* Search Bar */}
          <div className="mt-8 relative max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="Search projects..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-12 text-white focus:outline-none focus:border-nova-primary focus:ring-1 focus:ring-nova-primary transition-all"
            />
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="bg-nova-card border border-white/5 rounded-xl overflow-hidden hover:border-nova-primary/50 transition-all group flex flex-col">
              <Link to={`/template/${template.id}`} className="relative h-56 overflow-hidden bg-black block cursor-pointer">
                <img 
                  src={template.imageUrl} 
                  alt={template.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                
                {template.category && (
                    <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full border border-white/10 text-white uppercase tracking-wide">
                        {template.category}
                    </span>
                )}
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/60 backdrop-blur-sm p-3 rounded-full border border-white/20">
                        <Eye className="w-6 h-6 text-white" />
                    </div>
                </div>
              </Link>
              
              <div className="p-6 flex flex-col flex-grow relative">
                <div className="mb-4">
                    <Link to={`/template/${template.id}`} className="block hover:text-nova-primary transition-colors">
                        <h3 className="text-xl font-bold text-white mb-2">{template.name}</h3>
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{template.description}</p>
                </div>
                
                <div className="mt-auto pt-4 border-t border-white/5 flex gap-3">
                    <Link 
                        to={`/template/${template.id}`}
                        className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-white font-bold transition-all flex items-center justify-center gap-2 text-sm border border-white/10"
                    >
                        <Eye className="w-4 h-4" />
                        View
                    </Link>
                    <button 
                        onClick={handleContact}
                        className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg text-white font-bold transition-all flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-pink-500/20"
                    >
                        <Instagram className="w-4 h-4" />
                        Reply
                    </button>
                </div>
              </div>
            </div>
          ))}

          {filteredTemplates.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">
              No projects found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;