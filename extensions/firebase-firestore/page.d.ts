export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export function getDocument(options: { path: string }): Promise<Record<string, Json> | null>;
export function setDocument(options: { path: string; data: Record<string, Json>; merge?: boolean }): Promise<void>;
export function deleteDocument(options: { path: string }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';

export function onDocument(options: { path: string }, onChange: (value: Record<string, Json> | null) => void, onError?: (error: Error) => void): () => void;
