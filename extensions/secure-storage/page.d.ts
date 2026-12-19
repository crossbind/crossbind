export function setItem(options: { key: string; value: string }): Promise<void>;
export function getItem(options: { key: string }): Promise<string | null>;
export function removeItem(options: { key: string }): Promise<void>;
