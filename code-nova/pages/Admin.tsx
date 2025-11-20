
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { TemplateService, AuthService } from '../services/mockBackend';
import { Template } from '../types';
import { Trash2, Edit, Plus, Sparkles, Save, X, Link as LinkIcon, AlertTriangle, Shield, Lock } from 'lucide-react';
import { generateDescription } from '../services/geminiService';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState<Partial<Template>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  // Security Form State
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [isSavingCreds, setIsSavingCreds] = useState(false);

  useEffect(() => {
    refreshTemplates();
  }, []);

  const refreshTemplates = () => {
    setTemplates(TemplateService.getAll());
  };

  // Redirect or Warning if not Admin
  if (!user || user.role === 'restricted') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-900/20">
        <div className="text-center p-8 border border-red-500/50 rounded-xl bg-black">
          <h1 className="text-3xl font-bold text-red-500 mb-4">Access Restricted</h1>
          <p className="text-gray-300 mb-6">You do not have permission to view this page.</p>
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors border border-white/10"
          >
            Login as Admin
          </button>
        </div>
      </div>
    );
  }

  const handleEdit = (template: Template) => {
    setCurrentTemplate(template);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this template? This action cannot be undone.')) {
      // Perform delete in backend
      TemplateService.delete(id);
      
      // Optimistic update: Remove from UI immediately using string comparison for safety
      setTemplates(prev => prev.filter(t => String(t.id) !== String(id)));
      
      // Double check by refreshing from storage to ensure sync
      setTimeout(() => {
        refreshTemplates();
      }, 100);
    }
  };

  const handleDeleteAll = () => {
    if (window.confirm('WARNING: This will delete ALL templates immediately. This action cannot be undone. Are you sure?')) {
        TemplateService.deleteAll();
        setTemplates([]);
        refreshTemplates();
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTemplate.name || !currentTemplate.imageUrl) {
      alert("Name and Image URL are required");
      return;
    }

    const templateToSave = {
      ...currentTemplate,
      id: currentTemplate.id || Date.now().toString(),
      description: currentTemplate.description || '',
    } as Template;

    if (currentTemplate.id) {
      TemplateService.update(templateToSave);
    } else {
      TemplateService.add(templateToSave);
    }

    setIsEditing(false);
    setCurrentTemplate({});
    refreshTemplates();
  };

  const handleAiGenerate = async () => {
    if (!currentTemplate.name) {
        alert("Please enter a template name first.");
        return;
    }
    setIsGenerating(true);
    const desc = await generateDescription(currentTemplate.name);
    setCurrentTemplate(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail || !newAdminPassword) {
        alert("Please fill in all fields");
        return;
    }
    if (newAdminPassword.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (window.confirm("You are about to update the Admin login credentials. You will be logged out immediately. Continue?")) {
        setIsSavingCreds(true);
        try {
            await AuthService.updateAdminCredentials(newAdminEmail, newAdminPassword);
            await signOut();
            navigate('/login');
            alert("Credentials updated successfully. Please log in with your new details.");
        } catch (error) {
            alert("Failed to update credentials.");
        } finally {
            setIsSavingCreds(false);
        }
    }
  };

  const canEdit = user.role === 'admin';

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          {canEdit && (
            <div className="flex gap-3">
                 <button 
                  onClick={handleDeleteAll}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 rounded-lg font-medium transition-colors"
                  title="Delete All Templates"
                >
                  <Trash2 className="w-5 h-5" /> <span className="hidden sm:inline">Delete All</span>
                </button>
                 <button 
                  onClick={() => { 
                      setNewAdminEmail(user.email);
                      setIsSecurityOpen(true); 
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-medium transition-colors text-gray-300"
                  title="Security Settings"
                >
                  <Shield className="w-5 h-5" /> <span className="hidden sm:inline">Security</span>
                </button>
                <button 
                  onClick={() => { setCurrentTemplate({}); setIsEditing(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-nova-primary hover:bg-nova-primary/80 rounded-lg font-medium transition-colors"
                >
                  <Plus className="w-5 h-5" /> Add Template
                </button>
            </div>
          )}
        </div>

        {/* Security Modal */}
        {isSecurityOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-nova-card border border-nova-primary/50 rounded-xl p-6 w-full max-w-md shadow-2xl shadow-nova-primary/20">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-nova-primary">
                        <Shield className="w-6 h-6" /> 
                        Update Credentials
                    </h2>
                    <button onClick={() => setIsSecurityOpen(false)}><X className="w-6 h-6 text-gray-400" /></button>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 p-3 rounded-lg mb-6 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-200">
                        Changing your credentials will immediately log you out. You must remember these new details to access the dashboard again.
                    </p>
                </div>

                <form onSubmit={handleUpdateCredentials} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">New Admin Email</label>
                        <input 
                            type="email" 
                            required
                            value={newAdminEmail} 
                            onChange={e => setNewAdminEmail(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">New Password</label>
                        <div className="relative">
                            <input 
                                type="text" 
                                required
                                value={newAdminPassword} 
                                onChange={e => setNewAdminPassword(e.target.value)}
                                placeholder="Enter strong password"
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 pr-10 text-white focus:border-nova-primary outline-none"
                            />
                             <Lock className="absolute right-3 top-3.5 w-4 h-4 text-gray-500" />
                        </div>
                    </div>
                    
                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={() => setIsSecurityOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                        <button 
                            type="submit" 
                            disabled={isSavingCreds}
                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-nova-primary to-nova-secondary rounded-lg font-medium hover:opacity-90 disabled:opacity-50"
                        >
                            {isSavingCreds ? 'Updating...' : 'Update & Logout'}
                        </button>
                    </div>
                </form>
            </div>
          </div>
        )}

        {/* Edit/Add Form Modal Overlay */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-nova-card border border-white/10 rounded-xl p-6 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">{currentTemplate.id ? 'Edit Template' : 'New Template'}</h2>
                <button onClick={() => setIsEditing(false)}><X className="w-6 h-6 text-gray-400" /></button>
              </div>
              
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Template Name</label>
                  <input 
                    type="text" 
                    value={currentTemplate.name || ''} 
                    onChange={e => setCurrentTemplate({...currentTemplate, name: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                    <input 
                      type="text" 
                      value={currentTemplate.category || ''} 
                      onChange={e => setCurrentTemplate({...currentTemplate, category: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary outline-none"
                    />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Preview Image URL</label>
                    <input 
                      type="text" 
                      value={currentTemplate.imageUrl || ''} 
                      onChange={e => setCurrentTemplate({...currentTemplate, imageUrl: e.target.value})}
                      placeholder="https://..."
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary outline-none"
                    />
                  </div>
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Live Demo URL (Optional)</label>
                    <div className="relative">
                        <LinkIcon className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                        <input 
                        type="text" 
                        value={currentTemplate.demoUrl || ''} 
                        onChange={e => setCurrentTemplate({...currentTemplate, demoUrl: e.target.value})}
                        placeholder="https://your-demo-link.com"
                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-nova-primary outline-none"
                        />
                    </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                  <div className="relative">
                    <textarea 
                        value={currentTemplate.description || ''} 
                        onChange={e => setCurrentTemplate({...currentTemplate, description: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-nova-primary outline-none h-32"
                    />
                    <button 
                        type="button"
                        onClick={handleAiGenerate}
                        disabled={isGenerating}
                        className="absolute bottom-2 right-2 flex items-center gap-1 text-xs bg-nova-secondary/20 text-nova-secondary px-2 py-1 rounded hover:bg-nova-secondary/30 transition-colors disabled:opacity-50"
                    >
                        <Sparkles className="w-3 h-3" />
                        {isGenerating ? 'Thinking...' : 'Auto-Generate'}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-gray-400 hover:text-white">Cancel</button>
                  <button type="submit" className="flex items-center gap-2 px-6 py-2 bg-nova-primary rounded-lg font-medium hover:bg-nova-primary/90">
                    <Save className="w-4 h-4" /> Save Template
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Table List */}
        <div className="bg-nova-card border border-white/5 rounded-xl overflow-hidden min-h-[300px]">
          {templates.length > 0 ? (
            <table className="min-w-full divide-y divide-white/5">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Template</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {templates.map((template) => (
                  <tr key={template.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img className="h-10 w-10 rounded object-cover mr-3" src={template.imageUrl} alt="" />
                        <div className="text-sm font-medium text-white">{template.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {template.category || 'General'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 max-w-xs truncate">
                      {template.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {canEdit ? (
                          <div className="flex justify-end gap-3">
                              <button 
                                onClick={() => handleEdit(template)} 
                                className="p-2 bg-nova-accent/10 hover:bg-nova-accent/20 text-nova-accent rounded-lg transition-colors"
                                title="Edit Template"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDelete(template.id)} 
                                className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg transition-all hover:scale-105"
                                title="Delete Template"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                          </div>
                      ) : (
                          <span className="text-gray-600 text-xs italic">Read Only</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-20 text-gray-500">
                <AlertTriangle className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-lg font-medium">No Templates Found</p>
                <p className="text-sm">Click "Add Template" to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
