import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, Mail, Save, Camera, User as UserIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile, isLoading } = useAuth();
  const navigate = useNavigate();
  
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (!user) {
        navigate('/login');
        return;
    }
    setDisplayName(user.displayName);
    setPhotoURL(user.photoURL);
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ displayName, photoURL });
    setIsDirty(false);
  };

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
      setter(value);
      setIsDirty(true);
  };

  if (!user) return null;

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
         {/* Background Effects */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-nova-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-nova-secondary/10 rounded-full blur-[120px]" />
        </div>

      <div className="bg-nova-card border border-white/10 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden backdrop-blur-md">
        
        {/* Header */}
        <div className="bg-white/5 px-8 py-6 border-b border-white/5 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <UserIcon className="w-6 h-6 text-nova-primary" />
                User Profile
            </h1>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${user.role === 'admin' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
                {user.role.toUpperCase()}
            </span>
        </div>

        <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Avatar Section */}
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-nova-card ring-2 ring-nova-primary shadow-lg">
                            <img src={photoURL || user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute bottom-0 right-0 p-2 bg-nova-dark rounded-full border border-white/10 text-nova-primary">
                            <Camera className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <label className="block text-sm font-medium text-gray-400 mb-2">Avatar URL</label>
                        <input 
                            type="text" 
                            value={photoURL}
                            onChange={(e) => handleInputChange(setPhotoURL, e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary focus:ring-1 focus:ring-nova-primary outline-none transition-all"
                            placeholder="https://..."
                        />
                        <p className="text-xs text-gray-500 mt-2">Paste an image URL to update your avatar.</p>
                    </div>
                </div>

                <hr className="border-white/5" />

                {/* Info Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Display Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                            <input 
                                type="text" 
                                value={displayName}
                                onChange={(e) => handleInputChange(setDisplayName, e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-nova-primary focus:ring-1 focus:ring-nova-primary outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                        <div className="relative opacity-60 cursor-not-allowed">
                            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                            <input 
                                type="text" 
                                value={user.email}
                                disabled
                                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white"
                            />
                        </div>
                        <p className="text-xs text-gray-600 mt-1">Email cannot be changed.</p>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-end pt-4">
                    <button 
                        type="submit" 
                        disabled={!isDirty || isLoading}
                        className={`
                            flex items-center gap-2 px-8 py-3 rounded-lg font-bold shadow-lg transition-all
                            ${!isDirty || isLoading 
                                ? 'bg-white/5 text-gray-500 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-nova-primary to-nova-secondary text-white hover:shadow-nova-primary/25 hover:-translate-y-0.5'
                            }
                        `}
                    >
                        <Save className="w-5 h-5" />
                        {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>

            </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;