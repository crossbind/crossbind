export function requestPermission(): Promise<boolean>;
export function getToken(): Promise<string>;
export function subscribe(options: { topic: string }): Promise<void>;
export function unsubscribe(options: { topic: string }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';

export interface PushMessage { messageId?: string; title?: string; body?: string; data: Record<string, string> }

export function onMessage(onChange: (value: PushMessage) => void, onError?: (error: Error) => void): () => void;
export function onNotificationOpened(onChange: (value: PushMessage) => void, onError?: (error: Error) => void): () => void;
export function onTokenRefresh(onChange: (value: string) => void, onError?: (error: Error) => void): () => void;
