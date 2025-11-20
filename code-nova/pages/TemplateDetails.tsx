import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TemplateService } from '../services/mockBackend';
import { Template } from '../types';
import { Instagram, ExternalLink, ArrowLeft, Layout } from 'lucide-react';

const TemplateDetails = () => {
    const { id } = useParams();
    const [template, setTemplate] = useState<Template | undefined>();
    const INSTAGRAM_URL = 'https://www.instagram.com/codenova__696?igsh=MXNlcWIyY3M5aWhqZw==';

    useEffect(() => {
        if (id) {
            setTemplate(TemplateService.getById(id));
        }
    }, [id]);

    if (!template) {
        return (
             <div className="min-h-screen pt-32 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-400">Project Not Found</h2>
                    <Link to="/gallery" className="mt-4 inline-block text-nova-primary hover:underline">Back to Gallery</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Gallery
            </Link>
            
            {/* Layout with Image and Info */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image */}
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-nova-card group relative">
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <img src={template.imageUrl} alt={template.name} className="w-full h-full object-cover" />
                </div>
                
                {/* Info */}
                <div className="flex flex-col justify-center">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">{template.name}</h1>
                        </div>
                        
                        <span className="inline-block px-3 py-1 rounded-full bg-nova-primary/10 text-nova-primary text-sm font-medium mb-8 border border-nova-primary/20">
                            {template.category || 'Showcase'}
                        </span>
                        
                        <div className="prose prose-invert max-w-none mb-10">
                            <p className="text-gray-300 text-lg leading-relaxed">
                                {template.description}
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <a 
                            href={template.demoUrl || '#'} 
                            target="_blank"
                            rel="noreferrer"
                            className={`flex-1 py-4 bg-white text-black font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors ${!template.demoUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={(e) => !template.demoUrl && e.preventDefault()}
                        >
                            <Layout className="w-5 h-5" />
                            {template.demoUrl ? 'Live Preview' : 'No Preview Available'}
                        </a>
                         <button 
                            onClick={() => window.open(INSTAGRAM_URL, '_blank')}
                            className="flex-1 py-4 bg-nova-card text-white border border-white/10 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-white/5 transition-colors hover:border-nova-primary/50"
                        >
                            <Instagram className="w-5 h-5" />
                            Contact on Instagram
                        </button>
                    </div>
                    
                    <p className="mt-6 text-sm text-gray-500 text-center sm:text-left">
                        Like this design? Contact me to discuss customization and deployment.
                    </p>
                </div>
             </div>
        </div>
    )
}

export default TemplateDetails;