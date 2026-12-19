export function initialize(options: { appId: string; clientToken: string }): Promise<void>;
export function logEvent(options: { name: string; params?: Record<string, string | number> }): Promise<void>;
export function flush(): Promise<void>;
