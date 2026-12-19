import type { Clerk } from '@clerk/clerk-js';

export function initialize(options: {
    publishableKey: string;
    loadOptions?: Parameters<Clerk['load']>[0];
}): Promise<Clerk>;
