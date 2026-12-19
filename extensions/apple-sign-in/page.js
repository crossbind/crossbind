import { method } from '@crossbind/core-mobile/page';

export const signIn = method('apple-sign-in.signIn', { nonce: 'string', state: 'string' });
