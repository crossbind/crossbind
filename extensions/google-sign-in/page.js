import { method } from '@crossbind/core-mobile/page';

export const signIn = method('google-sign-in.signIn', { clientId: 'string', serverClientId: 'string?' });
export const signOut = method('google-sign-in.signOut');
