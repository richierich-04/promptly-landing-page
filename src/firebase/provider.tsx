'use client';
import React, {createContext, useContext, useMemo} from 'react';
import {FirebaseApp} from 'firebase/app';
import {Auth} from 'firebase/auth';
import {Firestore} from 'firebase/firestore';

interface FirebaseContextValue {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({
  children,
  ...props
}: {children: React.ReactNode} & FirebaseContextValue) {
  const value = useMemo(
    () => ({
      firebaseApp: props.firebaseApp,
      auth: props.auth,
      firestore: props.firestore,
    }),
    [props.firebaseApp, props.auth, props.firestore]
  );
  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

    