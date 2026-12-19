export function initialize(options: { appToken: string; sandbox: boolean }): Promise<void>;
export function trackEvent(options: { eventToken: string }): Promise<void>;
export function setEnabled(options: { enabled: boolean }): Promise<void>;
