import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Profile from './pages/Profile';
import TemplateDetails from './pages/TemplateDetails';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-nova-dark text-white font-sans selection:bg-nova-primary selection:text-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/template/:id" element={<TemplateDetails />} />
              {/* Placeholder route for contact since specific content wasn't requested */}
              <Route path="/contact" element={
                  <div className="min-h-screen pt-32 text-center">
                      <h1 className="text-3xl font-bold mb-4">Get In Touch</h1>
                      <p className="text-gray-400">Contact form coming soon.</p>
                  </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;