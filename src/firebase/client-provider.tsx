'use client';
import React, {useMemo} from 'react';
import {Auth, getAuth} from 'firebase/auth';
import {FirebaseApp} from 'firebase/app';
import {Firestore, getFirestore} from 'firebase/firestore';
import {FirebaseProvider, initializeFirebase} from '.';
import {UserProvider} from './auth/use-user';
import {FirebaseErrorListener} from '@/components/FirebaseErrorListener';

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

type FirebaseClientProviderProps = {
  children: React.ReactNode;
};

export function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const memoizedValue = useMemo(() => {
    if (!firebaseApp) {
      const a = initializeFirebase();
      firebaseApp = a.firebaseApp;
      auth = getAuth(a.firebaseApp);
      firestore = getFirestore(a.firebaseApp);
    }
    return {
      firebaseApp: firebaseApp!,
      auth: auth!,
      firestore: firestore!,
    };
  }, []);

  return (
    <FirebaseProvider
      firebaseApp={memoizedValue.firebaseApp}
      auth={memoizedValue.auth}
      firestore={memoizedValue.firestore}
    >
      <UserProvider>
        <FirebaseErrorListener />
        {children}
      </UserProvider>
    </FirebaseProvider>
  );
}

    