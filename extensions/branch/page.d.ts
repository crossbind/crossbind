export function initialize(options: { key: string }): Promise<Record<string, unknown>>;
export function handleUrl(options: { url: string }): Promise<Record<string, unknown>>;
export function setIdentity(options: { userId: string }): Promise<void>;
export function logout(): Promise<void>;
