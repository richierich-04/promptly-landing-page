import {initializeApp, FirebaseApp, getApps} from 'firebase/app';
import {Auth, getAuth} from 'firebase/auth';
import {Firestore, getFirestore} from 'firebase/firestore';
import {firebaseConfig} from './config';
import {FirebaseProvider, useFirebase} from './provider';
import {FirebaseClientProvider} from './client-provider';
import {useCollection} from './firestore/use-collection';
import {useDoc} from './firestore/use-doc';
import {useUser, UserProvider} from './auth/use-user';

export function initializeFirebase(): {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
} {
  if (getApps().length) {
    const firebaseApp = getApps()[0];
    const auth = getAuth(firebaseApp);
    const firestore = getFirestore(firebaseApp);
    return {firebaseApp, auth, firestore};
  }

  const firebaseApp = initializeApp(firebaseConfig);
  const auth = getAuth(firebaseApp);
  const firestore = getFirestore(firebaseApp);
  return {firebaseApp, auth, firestore};
}

export function useFirebaseApp() {
  return useFirebase().firebaseApp;
}

export function useFirestore() {
  return useFirebase().firestore;
}

export function useAuth() {
  return useFirebase().auth;
}

export {
  FirebaseProvider,
  FirebaseClientProvider,
  useCollection,
  useDoc,
  useUser,
  useFirebase,
};

    