export interface User { uid: string; email: string | null; anonymous: boolean }

export function signInAnonymously(): Promise<User>;
export function createUser(options: { email: string; password: string }): Promise<User>;
export function signIn(options: { email: string; password: string }): Promise<User>;
export function getCurrentUser(): Promise<User | null>;
export function getIdToken(): Promise<string>;
export function signOut(): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
