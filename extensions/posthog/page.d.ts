export function initialize(options: { token: string; host?: string }): Promise<void>;
export function identify(options: { userId: string }): Promise<void>;
export function capture(options: { name: string; params?: Record<string, string | number> }): Promise<void>;
export function reset(): Promise<void>;
export function flush(): Promise<void>;
