import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { supabase } from './backend';
import { authRedirectUrl, isNative } from './platform';

export interface AuthUser {
  id: string;
  email: string | null;
}

interface Ctx {
  user: AuthUser | null;
  loading: boolean;
  /** Email a six-digit code. */
  sendCode: (email: string) => Promise<void>;
  verifyCode: (email: string, code: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<Ctx | null>(null);

function need() {
  if (!supabase) throw new Error('cloud-disabled');
  return supabase;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      setUser(u ? { id: u.id, email: u.email ?? null } : null);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      setUser(u ? { id: u.id, email: u.email ?? null } : null);
    });

    // Native builds: the Google sign-in comes back through the app's URL scheme.
    let removeUrlListener: (() => void) | undefined;
    if (isNative) {
      import('@capacitor/app').then(({ App }) => {
        App.addListener('appUrlOpen', async ({ url }) => {
          const code = new URL(url).searchParams.get('code');
          if (code) await supabase!.auth.exchangeCodeForSession(code);
        }).then((handle) => {
          removeUrlListener = () => void handle.remove();
        });
      });
    }
    return () => {
      sub.subscription.unsubscribe();
      removeUrlListener?.();
    };
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      user,
      loading,
      async sendCode(email) {
        const { error } = await need().auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: authRedirectUrl() } });
        if (error) throw error;
      },
      async verifyCode(email, code) {
        const { error } = await need().auth.verifyOtp({ email, token: code, type: 'email' });
        if (error) throw error;
      },
      async signInWithGoogle() {
        const { data, error } = await need().auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo: authRedirectUrl(), skipBrowserRedirect: isNative },
        });
        if (error) throw error;
        if (isNative && data.url) window.open(data.url, '_system');
      },
      async signOut() {
        await need().auth.signOut();
      },
      async deleteAccount() {
        const { error } = await need().functions.invoke('delete-account', { method: 'POST' });
        if (error) throw error;
        await need().auth.signOut();
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): Ctx {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
