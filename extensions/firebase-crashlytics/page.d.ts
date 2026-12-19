export function log(options: { message: string }): Promise<void>;
export function recordError(options: { message: string }): Promise<void>;
export function setUserId(options: { userId: string }): Promise<void>;
export function setEnabled(options: { enabled: boolean }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
