export interface GoogleCredential { idToken: string }

export function signIn(options: { clientId: string; serverClientId?: string }): Promise<GoogleCredential>;
export function signOut(): Promise<void>;
