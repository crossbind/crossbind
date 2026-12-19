export function startTrace(options: { name: string }): Promise<void>;
export function incrementMetric(options: { name: string; metric: string; value: number }): Promise<void>;
export function stopTrace(options: { name: string }): Promise<void>;
export function setEnabled(options: { enabled: boolean }): Promise<void>;

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
