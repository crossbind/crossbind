export function start(options: { devKey: string; appleAppId?: string }): Promise<void>;
export function logEvent(options: { name: string; params?: Record<string, string | number> }): Promise<void>;
export function setCustomerUserId(options: { userId: string }): Promise<void>;
