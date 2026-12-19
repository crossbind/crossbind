export function initialize(options: { appId: string; apiKey: string; projectId: string; senderId: string }): Promise<void>;
export function getToken(options?: { forceRefresh?: boolean }): Promise<string>;
