/* Auth context - tracks Firebase Auth state and verifies admin status via Firestore.
   Degrades gracefully (no user, not loading) when Firebase hasn't been configured yet. */
import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../firebase/config';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          setIsAdmin(adminDoc.exists());
        } catch {
          setIsAdmin(false);
        }
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase is not configured yet. Set VITE_FIREBASE_* values in client/.env.');
    }
    const result = await signInWithEmailAndPassword(auth, email, password);
    const adminDoc = await getDoc(doc(db, 'admins', result.user.uid));
    if (!adminDoc.exists()) {
      await signOut(auth);
      throw new Error('This account is not authorized for admin access.');
    }
    return result.user;
  };

  const logout = () => (isFirebaseConfigured ? signOut(auth) : Promise.resolve());

  const resetPassword = (email) => {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase is not configured yet. Set VITE_FIREBASE_* values in client/.env.');
    }
    return sendPasswordResetEmail(auth, email);
  };

  const value = { currentUser, isAdmin, loading, login, logout, resetPassword };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
