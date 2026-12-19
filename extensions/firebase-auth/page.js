import { method } from '@crossbind/core-mobile/page';

export const signInAnonymously = method('firebase-auth.signInAnonymously');
export const createUser = method('firebase-auth.createUser', { email: 'string', password: 'string' });
export const signIn = method('firebase-auth.signIn', { email: 'string', password: 'string' });
export const getCurrentUser = method('firebase-auth.getCurrentUser');
export const getIdToken = method('firebase-auth.getIdToken');
export const signOut = method('firebase-auth.signOut');

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
