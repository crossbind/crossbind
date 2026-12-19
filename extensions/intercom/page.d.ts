export function initialize(options: { apiKey: string; appId: string }): Promise<void>;
export function login(options: { userId: string; jwt: string }): Promise<void>;
export function loginGuest(): Promise<void>;
export function present(): Promise<void>;
export function logout(): Promise<void>;
