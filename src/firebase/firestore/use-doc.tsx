'use client';
import {
  onSnapshot,
  doc,
  DocumentReference,
  DocumentSnapshot,
  FirestoreError,
} from 'firebase/firestore';
import {useEffect, useState}from 'react';
import {useFirestore} from '..';
import {errorEmitter} from '../error-emitter';
import {FirestorePermissionError, SecurityRuleContext} from '../errors';

type State<T> = {
  loading: boolean;
  error: FirestoreError | null;
  data: T | null;
};

export function useDoc<T>(path: string): State<T>;
export function useDoc<T>(ref: DocumentReference<T> | null): State<T>;
export function useDoc<T>(
  pathOrRef: string | DocumentReference<T> | null
): State<T> {
  const firestore = useFirestore();
  const [state, setState] = useState<State<T>>({
    loading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    if (!firestore || !pathOrRef) {
      return;
    }
    const ref =
      typeof pathOrRef === 'string' ? doc(firestore, pathOrRef) : pathOrRef;

    const unsubscribe = onSnapshot(
      ref,
      (snapshot: DocumentSnapshot<DocumentData>) => {
        const data: T | null = snapshot.exists()
          ? ({id: snapshot.id, ...snapshot.data()} as T)
          : null;
        setState({loading: false, error: null, data});
      },
      (error: FirestoreError) => {
        const permissionError = new FirestorePermissionError({
          path: ref.path,
          operation: 'get',
        } as SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
        setState({loading: false, error, data: null});
      }
    );

    return () => unsubscribe();
  }, [firestore, pathOrRef]);

  return state;
}

    