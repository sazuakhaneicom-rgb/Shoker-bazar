import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const STORAGE_KEY = 'shokher-bazar-auth';

const loadUser = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  // Demo sign in with phone + password
  const signIn = async (phone, password) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    const demoUser = {
      id: 'user_demo_001',
      name: 'ডেমো ব্যবহারকারী',
      phone: phone,
      email: 'demo@gmail.com',
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    setUser(demoUser);
    setLoading(false);
    return demoUser;
  };

  // Demo sign up
  const signUp = async (name, phone, password, email = '') => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser = {
      id: `user_${Date.now()}`,
      name,
      phone,
      email: email || 'demo@gmail.com',
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setLoading(false);
    return newUser;
  };

  // Super Admin sign in (email + password)
  const signInAdmin = async (email, password) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));
    const cleanEmail = (email || '').trim().toLowerCase();
    if (cleanEmail !== 'sazu@gmail.com' || password !== '123456') {
      setLoading(false);
      return { success: false, error: 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।' };
    }
    const adminUser = {
      id: 'admin_sazu',
      name: 'Sazu (Super Admin)',
      phone: '01571250709',
      email: 'sazu@gmail.com',
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    setUser(adminUser);
    setLoading(false);
    return { success: true, user: adminUser };
  };

  // Legacy demo helper kept for compatibility if referenced
  const signInAsAdmin = () => signInAdmin('sazu@gmail.com', '123456');

  const signOut = () => {
    setUser(null);
  };

  const isAdmin = user?.role === 'admin' && user?.email === 'sazu@gmail.com';

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAuthenticated: !!user,
      isAdmin,
      signIn,
      signUp,
      signInAdmin,
      signInAsAdmin,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

