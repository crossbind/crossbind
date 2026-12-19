import { method } from '@crossbind/core-mobile/page';

export const initialize = method('applovin-max.initialize', { sdkKey: 'string' });
export const showInterstitial = method('applovin-max.showInterstitial', { adUnitId: 'string' });
