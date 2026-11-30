import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Role, User, MemberProfileRecord } from "../types";
import { apiGet, apiPost } from "../lib/api";
import { supabase } from "../lib/supabase";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  // True until the Supabase session check settles. Route guards must not make
  // an anonymous/redirect decision while this is still in flight.
  isRestoring: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (
    fullName: string,
    email: string,
    password: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
}

interface AuthResponse {
  session: { access_token: string; refresh_token: string } | null;
  user: {
    id: string;
    email?: string;
    role: Role;
    full_name?: string;
    created_at?: string;
    membership_expires_at?: string | null;
  };
}

// Written by older builds. Supabase owns the real session; this copy is only
// removed on startup so a signed-out browser cannot display a stale identity.
const LEGACY_STORAGE_KEY = "riverside-auth-user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Never trust a stored user object: it can outlive the Supabase session and
  // render a signed-in UI for someone who is signed out. Start unknown instead.
  const [user, setUser] = useState<User | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Older builds cached the user here. Supabase's own session storage is the
    // only source of truth now, so remove that copy before getSession resolves.
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Storage can be disabled; it must not break authentication.
    }

    async function restoreSession() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!mounted) return;
        if (!session) {
          setUser(null);
          return;
        }

        const response = await apiGet<{
          user: { id: string; email?: string; role: Role };
        }>("/auth/me");
        if (!mounted) return;

        setUser({
          id: response.user.id,
          email: response.user.email ?? session.user.email ?? "",
          fullName: session.user.user_metadata.full_name ?? "Riverside member",
          role: response.user.role,
          membershipTier: "Standard",
          joinedAt: session.user.created_at,
        });
      } catch (error) {
        if (!mounted) return;
        // A failed restore must not leave a stale identity on screen.
        console.error("Failed to restore session", error);
        setUser(null);
      } finally {
        // Every path — no session, a restored session, or a failed check —
        // settles the guard. Without this a failed restore would spin forever.
        if (mounted) setIsRestoring(false);
      }
    }

    void restoreSession();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) setUser(null);
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Refreshes the display name from the profile of whoever is signed in.
  //
  // Two things here keep this from looping. The effect is keyed on the id, not
  // the user object, and the set below keeps the same reference when the name has
  // not actually changed. Without the second guard this fired once a second
  // forever: a new `user` object recreated the callback, which re-ran the effect,
  // which set a new object again. The previous `/members/me` call hid it, because
  // it always failed for a member and so never reached the set.
  const userId = user?.id ?? null;

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    async function loadProfile() {
      try {
        // Own profile comes from /profile/me. There is no /members/me: that path
        // falls through to the staff-and-admin-only GET /members/:id, so every
        // member got a 403.
        const profile = await apiGet<MemberProfileRecord>("/profile/me");
        if (cancelled) return;
        setUser(prev =>
          prev && prev.fullName === profile.full_name
            ? prev
            : prev && { ...prev, fullName: profile.full_name },
        );
      } catch (err) {
        // Logged rather than swallowed: a stale name here is the only symptom of
        // a broken profile fetch, which is how this went unnoticed.
        console.error("Failed to fetch profile", err);
      }
    }

    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [userId]);
  
  const login = useCallback(
    async (email: string, password: string): Promise<User> => {
      const response = await apiPost<AuthResponse>("/auth/login", {
        email,
        password,
      });
      if (!response.session) throw new Error("No active session was created");
      const { error } = await supabase.auth.setSession(response.session);
      if (error) throw error;

      const authenticated: User = {
        id: response.user.id,
        email: response.user.email ?? email,
        fullName: response.user.full_name ?? "Riverside member",
        role: response.user.role,
        membershipTier: "Standard",
        joinedAt: response.user.created_at,
      };
      setUser(authenticated);
      return authenticated;
    },
    [],
  );

  const register = useCallback(
    async (fullName: string, email: string, password: string) => {
      const response = await apiPost<AuthResponse>("/auth/signup", {
        email,
        password,
        full_name: fullName,
      });

      if (response.session) {
        const { error } = await supabase.auth.setSession(response.session);
        if (error) throw error;
        setUser({
          id: response.user.id,
          email,
          fullName,
          role: "member",
          membershipTier: "Standard",
          joinedAt: response.user.created_at,
        });
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isRestoring,
      login,
      register,
      logout,
    }),
    [isRestoring, login, logout, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export function resolveRoleLabel(role: Role): string {
  switch (role) {
    case "admin":
      return "Admin";
    case "staff":
      return "Staff";
    case "member":
      return "Member";
    default:
      return "Visitor";
  }
}
