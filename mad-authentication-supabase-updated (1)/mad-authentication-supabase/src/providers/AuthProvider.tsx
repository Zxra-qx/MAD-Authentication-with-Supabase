import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import type { Session, SupabaseClient } from '@supabase/supabase-js';

type AuthState = {
  session: Session | null;
  isRestoring: boolean;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

type AuthProviderProps = PropsWithChildren<{ client: SupabaseClient }>;

export function AuthProvider({ client, children }: AuthProviderProps) {
  const [auth, setAuth] = useState<AuthState>({
    session: null,
    isRestoring: true,
  });

  useEffect(() => {
    const { data: { subscription } } = client.auth.onAuthStateChange(
      (_event, session) => {
        setAuth({ session, isRestoring: false });
      },
    );

    return () => subscription.unsubscribe();
  }, [client]);

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return auth;
}
