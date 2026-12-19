export function requestPermission(): Promise<boolean>;
export function schedule(options: { id: string; title: string; body: string; at: number }): Promise<void>;
export function cancel(options: { id: string }): Promise<void>;
