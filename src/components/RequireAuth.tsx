import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function RequireOnboarded({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (profile && !profile.onboardingComplete) {
    if (!profile.agreedToTerms || !profile.consentedToDataUse) {
      return <Navigate to="/onboarding/account" replace />;
    }
    if (!profile.displayName) return <Navigate to="/onboarding/name" replace />;
    return <Navigate to="/onboarding/improve-models" replace />;
  }
  return <>{children}</>;
}
