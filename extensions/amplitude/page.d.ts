export function initialize(options: { apiKey: string }): Promise<void>;
export function identify(options: { userId: string }): Promise<void>;
export function track(options: { name: string; params?: Record<string, string | number> }): Promise<void>;
export function reset(): Promise<void>;
export function flush(): Promise<void>;
