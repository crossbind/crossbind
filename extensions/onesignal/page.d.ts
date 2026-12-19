export function initialize(options: { appId: string }): Promise<void>;
export function requestPermission(): Promise<boolean>;
export function login(options: { externalId: string }): Promise<void>;
export function logout(): Promise<void>;
