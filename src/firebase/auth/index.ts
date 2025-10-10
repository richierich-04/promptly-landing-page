'use client';
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebase } from '@/firebase/provider';
import { initializeFirebase } from '..';

async function socialSignIn(provider: GoogleAuthProvider | GithubAuthProvider) {
  const { auth, firestore } = initializeFirebase();
  try {
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;

    if (user) {
      const userRef = doc(firestore, 'users', user.uid);
      const docSnap = await getDoc(userRef);

      if (!docSnap.exists()) {
        // User is new, create a document for them
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          createdAt: new Date().toISOString(),
        });
      }
    }
    return userCredential;
  } catch (e: any) {
    console.error(e);
  }
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  return await socialSignIn(provider);
}

export async function signInWithGithub() {
  const provider = new GithubAuthProvider();
  return await socialSignIn(provider);
}

export async function signOut() {
  const auth = getAuth();
  await auth.signOut();
}
