'use client';
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  const auth = getAuth();
  try {
    const userCredential = await signInWithPopup(auth, provider);
    return userCredential;
  } catch (e: any) {
    console.error(e);
  }
}

export async function signInWithGithub() {
  const provider = new GithubAuthProvider();
  const auth = getAuth();
  try {
    const userCredential = await signInWithPopup(auth, provider);
    return userCredential;
  } catch (e: any) {
    console.error(e);
  }
}

export async function signOut() {
  const auth = getAuth();
  await auth.signOut();
}

    