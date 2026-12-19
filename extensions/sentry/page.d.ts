export function initialize(options: { dsn: string }): Promise<void>;
export function captureMessage(options: { message: string }): Promise<string>;
export function captureException(options: { message: string }): Promise<string>;
