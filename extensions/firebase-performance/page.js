import { method } from '@crossbind/core-mobile/page';

export const startTrace = method('firebase-performance.startTrace', { name: 'trace' });
export const incrementMetric = method('firebase-performance.incrementMetric', { name: 'trace', metric: 'metric', value: 'integer' });
export const stopTrace = method('firebase-performance.stopTrace', { name: 'trace' });
export const setEnabled = method('firebase-performance.setEnabled', { enabled: 'boolean' });

export { initialize, isInitialized } from '@crossbind/extension-firebase/page';
