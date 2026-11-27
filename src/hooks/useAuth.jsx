import { useState, useEffect, createContext, useContext } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const AuthContext = createContext(null);
const DEMO_AUTH_KEY = 'everafter_admin_session_demo';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoAuth, setIsDemoAuth] = useState(false);

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      // Check active Supabase session
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        setIsDemoAuth(false);
        setLoading(false);
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setIsDemoAuth(false);
        setLoading(false);
      });

      return () => subscription.unsubscribe();
    } else {
      // Check local demo admin session
      try {
        const demoSession = localStorage.getItem(DEMO_AUTH_KEY);
        if (demoSession) {
          setUser(JSON.parse(demoSession));
          setIsDemoAuth(true);
        }
      } catch (e) {
        console.warn('Demo session parse error:', e);
      }
      setLoading(false);
    }
  }, []);

  const signIn = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { user: null, error: error.message };
      setUser(data.user);
      setIsDemoAuth(false);
      return { user: data.user, error: null };
    } else {
      // In demo mode, simulate successful admin login
      const demoUser = {
        id: '00000000-demo-admin-user-000000000001',
        email: email || 'admin@everafterwedding.com',
        user_metadata: { name: 'Wedding Administrator (Demo)' },
      };
      localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      setIsDemoAuth(true);
      return { user: demoUser, error: null };
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(DEMO_AUTH_KEY);
    }
    setUser(null);
    setIsDemoAuth(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isDemoAuth, isConfigured: isSupabaseConfigured, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
