import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// Fill these in from Firebase Console → Project settings → General → Your apps.
// Safe to expose client-side; access is controlled by Firestore/Storage rules,
// not by keeping this object secret.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app);

const googleProvider = new GoogleAuthProvider();

export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function signUpWithPassword(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function signInWithPassword(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

/**
 * Passwordless "check your email" sign-in.
 *
 * Firebase Auth's native mechanism for this flow is a sign-in link rather
 * than a numeric code — the user gets an email with a link that finishes
 * the sign-in when opened back on this site. This is what powers the
 * "check your email to finish signing in" screen. If you specifically need
 * a numeric one-time code instead of a link, that requires a small backend
 * (e.g. a Cloud Function that generates and verifies the code) since
 * Firebase Auth doesn't issue numeric email codes out of the box.
 */
export function sendEmailOtp(email: string) {
  const actionCodeSettings = {
    url: `${window.location.origin}/verify`,
    handleCodeInApp: true,
  };
  return sendSignInLinkToEmail(auth, email, actionCodeSettings).then(() => {
    window.localStorage.setItem("caude-pending-email", email);
  });
}

export function isEmailOtpLink(url: string) {
  return isSignInWithEmailLink(auth, url);
}

export function completeEmailOtp(email: string, url: string) {
  return signInWithEmailLink(auth, email, url);
}
