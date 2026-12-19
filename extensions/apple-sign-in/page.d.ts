export interface AppleCredential { user: string; idToken: string; authorizationCode: string; state: string }

export function signIn(options: { nonce: string; state: string }): Promise<AppleCredential>;
