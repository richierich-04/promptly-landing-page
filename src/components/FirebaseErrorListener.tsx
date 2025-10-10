'use client';
import React, {useEffect} from 'react';
import {useUser} from '@/firebase';
import {getAuth} from 'firebase/auth';
import {errorEmitter} from '@/firebase/error-emitter';

export function FirebaseErrorListener() {
  const {user} = useUser();
  useEffect(() => {
    errorEmitter.on('permission-error', async (error) => {
      const auth = getAuth();
      const updatedContext = {
        ...error.context,
        auth: user
          ? {
              uid: user.uid,
              token: await user.getIdTokenResult(),
            }
          : null,
      };
      throw new Error(
        `FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:\n${JSON.stringify(
          updatedContext,
          null,
          2
        )}`
      );
    });

    return () => {
      errorEmitter.off('permission-error', () => {});
    };
  }, [user]);

  return <></>;
}

    