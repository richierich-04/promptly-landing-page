'use client';
import {
  collection,
  onSnapshot,
  query,
  where,
  Query,
  DocumentData,
  FirestoreError,
  QuerySnapshot,
} from 'firebase/firestore';
import {useEffect, useState} from 'react';
import {useFirestore} from '..';
import {errorEmitter} from '../error-emitter';
import {FirestorePermissionError, SecurityRuleContext} from '../errors';

type State<T> = {
  loading: boolean;
  error: FirestoreError | null;
  data: T[];
};

export function useCollection<T>(path: string): State<T>;
export function useCollection<T>(ref: Query<T> | null): State<T>;
export function useCollection<T>(
  pathOrRef: string | Query<T> | null
): State<T> {
  const firestore = useFirestore();
  const [state, setState] = useState<State<T>>({
    loading: true,
    error: null,
    data: [],
  });

  useEffect(() => {
    if (!firestore || !pathOrRef) {
      return;
    }
    const query =
      typeof pathOrRef === 'string' ? collection(firestore, pathOrRef) : pathOrRef;

    const unsubscribe = onSnapshot(
      query,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const data: T[] = snapshot.docs.map(
          (doc) => ({id: doc.id, ...doc.data()} as unknown as T)
        );
        setState({loading: false, error: null, data});
      },
      (error: FirestoreError) => {
        const permissionError = new FirestorePermissionError({
          path: typeof query.path === 'string' ? query.path : 'unknown',
          operation: 'list',
        } as SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
        setState({loading: false, error, data: []});
      }
    );

    return () => unsubscribe();
  }, [firestore, pathOrRef]);

  return state;
}

    