import { method } from '@crossbind/core-mobile/page';

export const initialize = method('admob.initialize');
export const showInterstitial = method('admob.showInterstitial', { adUnitId: 'string' });
