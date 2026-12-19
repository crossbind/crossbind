export interface Package { id: string; productId: string; price: string }
export interface CustomerInfo { activeEntitlements: string[] }

export function configure(options: { apiKey: string; appUserId?: string }): Promise<void>;
export function getOfferings(): Promise<Package[]>;
export function getCustomerInfo(): Promise<CustomerInfo>;
export function purchase(options: { packageId: string }): Promise<CustomerInfo>;
export function restorePurchases(): Promise<CustomerInfo>;
export function logIn(options: { appUserId: string }): Promise<CustomerInfo>;
export function logOut(): Promise<CustomerInfo>;

export function onCustomerInfoChanged(onChange: (value: CustomerInfo) => void, onError?: (error: Error) => void): () => void;
