import { listener, method } from '@crossbind/core-mobile/page';

export const getDocument = method('firebase-firestore.getDocument', { path: 'document' });
export const setDocument = method('firebase-firestore.setDocument', { path: 'document', data: 'fields', merge: 'boolean?' });
export const deleteDocument = method('firebase-firestore.deleteDocument', { path: 'document' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';

export const onDocument = listener('firebase-firestore.onDocument', { path: 'document' });
