export function logEvent(options: { name: string; params?: Record<string, string | number> }): Promise<void>;
export function setUserId(options: { userId: string }): Promise<void>;
export function setEnabled(options: { enabled: boolean }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
