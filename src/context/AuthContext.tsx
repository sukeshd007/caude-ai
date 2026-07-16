import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  agreedToTerms: boolean;
  consentedToDataUse: boolean;
  modelTrainingOptIn: boolean;
  onboardingComplete: boolean;
  plan: "free" | "paid";
}

interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  saveProfile: (patch: Partial<UserProfile>) => Promise<void>;
}

const AuthCtx = createContext<AuthState | null>(null);

function blankProfile(user: User): UserProfile {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    agreedToTerms: false,
    consentedToDataUse: false,
    modelTrainingOptIn: false,
    onboardingComplete: false,
    plan: "free",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(u: User) {
    const ref = doc(db, "users", u.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      setProfile(snap.data() as UserProfile);
    } else {
      const fresh = blankProfile(u);
      await setDoc(ref, { ...fresh, createdAt: serverTimestamp() });
      setProfile(fresh);
    }
  }

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        await loadProfile(u);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  async function refreshProfile() {
    if (user) await loadProfile(user);
  }

  async function saveProfile(patch: Partial<UserProfile>) {
    if (!user) return;
    const ref = doc(db, "users", user.uid);
    await updateDoc(ref, patch);
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
  }

  return (
    <AuthCtx.Provider value={{ user, profile, loading, refreshProfile, saveProfile }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
