export function configure(options: { apiKey: string }): Promise<void>;
export function identify(options: { userId: string }): Promise<void>;
export function register(options: { placement: string }): Promise<void>;
export function reset(): Promise<void>;
