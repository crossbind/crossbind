import { method } from '@crossbind/core-mobile/page';

export const upload = method('firebase-storage.upload', { bucket: 'bucket', path: 'path', base64: 'base64', contentType: 'string?' });
export const getDownloadURL = method('firebase-storage.getDownloadURL', { bucket: 'bucket', path: 'path' });
export const deleteObject = method('firebase-storage.deleteObject', { bucket: 'bucket', path: 'path' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
