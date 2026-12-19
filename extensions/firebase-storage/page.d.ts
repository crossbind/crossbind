export function upload(options: { bucket: string; path: string; base64: string; contentType?: string }): Promise<void>;
export function getDownloadURL(options: { bucket: string; path: string }): Promise<string>;
export function deleteObject(options: { bucket: string; path: string }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
