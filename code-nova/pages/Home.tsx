import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Layout, Zap, Shield, Database, Cpu, Instagram } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-nova-primary/20 blur-[120px]" />
            <div className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-nova-secondary/20 blur-[100px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            <span className="block text-white mb-2">Digital Architecture</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-nova-primary via-pink-500 to-nova-accent animate-gradient-x">
              Showcased by Code Nova
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
            Browse my collection of high-performance website templates. 
            See something you like? Contact me directly to bring your vision to life.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link 
              to="/gallery"
              className="group px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 transition-all flex items-center gap-2"
            >
              View Portfolio
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="https://www.instagram.com/codenova__696?igsh=MXNlcWIyY3M5aWhqZw=="
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center gap-2"
            >
              <Instagram className="w-5 h-5" />
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-nova-card/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Design Philosophy</h2>
            <p className="mt-4 text-gray-400">Every pixel is crafted with purpose.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <Zap className="w-8 h-8 text-yellow-400" />, title: "Performance First", desc: "Optimized code ensuring the fastest load times for your audience." },
              { icon: <Shield className="w-8 h-8 text-green-400" />, title: "Robust Structure", desc: "Built on solid architectural principles ready for production." },
              { icon: <Layout className="w-8 h-8 text-nova-accent" />, title: "Future Aesthetics", desc: "Visuals that stand out in the modern digital landscape." }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-nova-primary/50 transition-colors group">
                <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
             <img 
              src="https://picsum.photos/id/3/800/600" 
              alt="About Code Nova" 
              className="rounded-2xl shadow-2xl shadow-nova-primary/20 border border-white/10"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Code className="w-8 h-8 text-nova-secondary" />
              About My Work
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              I build digital experiences for the visionaries of tomorrow. This site serves as a gallery of my best work. 
              Unlike standard marketplaces, I offer a personal touch. Browse the collection, and if a design speaks to you, 
              reach out directly on Instagram to discuss how we can deploy it for your brand.
            </p>
            <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3 text-gray-400">
                    <Database className="w-5 h-5 text-nova-primary" />
                    <span>Modern Tech Stack</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                    <Cpu className="w-5 h-5 text-nova-primary" />
                    <span>Tailored Solutions</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="py-20 bg-gradient-to-b from-transparent to-nova-dark">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-8">Ready to Elevate Your Brand?</h2>
          <p className="text-xl text-gray-400 mb-10">Take a look at the gallery and let's talk.</p>
          <Link to="/gallery" className="px-10 py-4 bg-nova-primary hover:bg-nova-primary/80 text-white rounded-lg font-bold transition-all shadow-lg shadow-nova-primary/25">
            Open Gallery
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;