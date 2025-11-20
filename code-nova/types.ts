
export interface Template {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price?: string;
  category?: string;
  demoUrl?: string;
}

export interface User {
  email: string;
  displayName: string;
  photoURL: string;
  role: 'admin' | 'viewer' | 'restricted';
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<User | undefined>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export const ADMIN_EMAILS = ['manager@codenova.tech']; 
// We no longer maintain a strict list of viewer emails; anyone else is a viewer.
