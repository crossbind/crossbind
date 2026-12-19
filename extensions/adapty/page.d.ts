export interface Profile { activeAccessLevels: string[] }

export function configure(options: { apiKey: string; appUserId?: string }): Promise<void>;
export function getProducts(options: { placementId: string }): Promise<{ id: string; price: string }[]>;
export function purchase(options: { placementId: string; productId: string }): Promise<Profile>;
export function getProfile(): Promise<Profile>;
export function restorePurchases(): Promise<Profile>;
