export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export function call(options: { name: string; region?: string; data?: Record<string, Json> }): Promise<Json>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
