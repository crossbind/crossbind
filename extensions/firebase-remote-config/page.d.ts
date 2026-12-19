export function fetchAndActivate(): Promise<boolean>;
export function getString(options: { key: string }): Promise<string>;
export function getBoolean(options: { key: string }): Promise<boolean>;
export function getNumber(options: { key: string }): Promise<number>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
