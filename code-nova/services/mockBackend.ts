
import { Template, User } from '../types';

const STORAGE_KEY = 'code_nova_templates';
const USERS_DB_KEY = 'code_nova_users_db';
const ADMIN_CONFIG_KEY = 'code_nova_admin_config';

// Default credentials (used if no custom credentials are set)
// UPDATED: Stronger default credentials as requested
const DEFAULT_ADMIN_CONFIG = {
  email: 'ghost_root_x99@codenova.tech',
  password: 'Z#9v!L2$mP@5nQ8*Wk'
};

// Helper to get current admin credentials
const getAdminConfig = () => {
  const stored = localStorage.getItem(ADMIN_CONFIG_KEY);
  return stored ? JSON.parse(stored) : DEFAULT_ADMIN_CONFIG;
};

// Initial Mock Data - Cleared as requested to start fresh
const INITIAL_TEMPLATES: Template[] = [];

export const TemplateService = {
  getAll: (): Template[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TEMPLATES));
      return INITIAL_TEMPLATES;
    }
    return JSON.parse(stored);
  },

  getById: (id: string): Template | undefined => {
    const templates = TemplateService.getAll();
    return templates.find(t => t.id === id);
  },

  add: (template: Template): void => {
    const templates = TemplateService.getAll();
    templates.push(template);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
  },

  update: (updatedTemplate: Template): void => {
    let templates = TemplateService.getAll();
    templates = templates.map(t => t.id === updatedTemplate.id ? updatedTemplate : t);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
  },

  delete: (id: string): void => {
    const templates = TemplateService.getAll();
    // Ensure type safety by converting both to strings before comparison to avoid bugs
    const filteredTemplates = templates.filter(t => String(t.id) !== String(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTemplates));
  },

  deleteAll: (): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};

// Mock Authentication Service & User Persistence

const getUsersDB = (): Record<string, User> => {
  const stored = localStorage.getItem(USERS_DB_KEY);
  return stored ? JSON.parse(stored) : {};
};

const saveUserToDB = (user: User) => {
  const db = getUsersDB();
  db[user.email] = user;
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
};

export const AuthService = {
  mockLogin: async (email: string, password: string): Promise<User> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const adminConfig = getAdminConfig();
    let role: 'admin' | 'viewer' = 'viewer';
    let initialDisplayName = email.split('@')[0];
    let initialPhotoURL = `https://ui-avatars.com/api/?name=${email}&background=random`;

    // Admin Check (Dynamic)
    if (email.toLowerCase() === adminConfig.email.toLowerCase()) {
      if (password === adminConfig.password) {
        role = 'admin';
        initialDisplayName = 'Code Nova';
        // Use Site Branding Color (#a855f7) for Admin Avatar
        initialPhotoURL = 'https://ui-avatars.com/api/?name=Code+Nova&background=a855f7&color=ffffff&bold=true&size=128&rounded=true';
      } else {
        throw new Error("Invalid Credentials");
      }
    } else {
      // Viewer Check
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }
    }

    // Check Persistence
    const db = getUsersDB();
    if (db[email]) {
      const storedUser = db[email];
      
      // FORCE UPDATE ADMIN: If the stored admin photo/name doesn't match the branding, update it.
      if (role === 'admin') {
         if (storedUser.photoURL !== initialPhotoURL || storedUser.displayName !== initialDisplayName) {
             const updatedAdmin: User = { ...storedUser, photoURL: initialPhotoURL, displayName: initialDisplayName, role: 'admin' };
             saveUserToDB(updatedAdmin);
             return updatedAdmin;
         }
      }

      if (storedUser.role !== role) {
          const fixedUser = { ...storedUser, role };
          saveUserToDB(fixedUser);
          return fixedUser;
      }
      return storedUser;
    }

    // Create New User in DB
    const newUser: User = {
      email,
      displayName: initialDisplayName,
      photoURL: initialPhotoURL,
      role
    };
    
    saveUserToDB(newUser);
    return newUser;
  },

  updateProfile: async (email: string, updates: Partial<User>): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
    
    const db = getUsersDB();
    const user = db[email];
    
    if (!user) {
      throw new Error("User not found");
    }

    // Prevent role updates via profile edit
    const safeUpdates = { ...updates };
    delete (safeUpdates as any).role;
    delete (safeUpdates as any).email;

    const updatedUser = { ...user, ...safeUpdates };
    saveUserToDB(updatedUser);
    
    return updatedUser;
  },

  updateAdminCredentials: async (newEmail: string, newPassword: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate secure delay
    localStorage.setItem(ADMIN_CONFIG_KEY, JSON.stringify({
        email: newEmail,
        password: newPassword
    }));
  }
};
