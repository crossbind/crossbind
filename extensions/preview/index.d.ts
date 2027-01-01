export interface Account {
    id: string;
    name: string;
}

/** A preview of the account's list: a dev server's, on its address, or a snapshot's, at its version. */
export interface ListedSession {
    id: string;
    source: 'dev' | 'snapshot';
    project: { name: string };
    createdAt: string;
    /** A dev server's address, as "192.168.1.6:5173". */
    on?: string;
    /** A snapshot's version, and the one this device opened last, or null. */
    version?: number;
    opened?: number | null;
    /** For an organization entry, id identifies the entry until check returns the device session. */
    workspace?: string;
    shared?: boolean;
}

export interface Organization {
    id: string;
    name: string;
    role: 'owner' | 'admin' | 'developer' | 'viewer';
}

/** The Open sheet's lines of a session whose source proved it is that session. */
export interface CheckedSession {
    session: string;
    presentation?: 'window' | 'vr' | 'hybrid';
    organization?: string;
    source: 'dev' | 'snapshot';
    project: { name: string };
    account: { name: string };
    on?: string;
    version?: number;
    opened?: number | null;
}

/** The account in use and all signed in, it first. */
export interface SignedIn {
    account: Account | null;
    accounts: Account[];
    cloud: string;
    keyring: boolean;
}

/** The first message of a sign-in, a TV's with its code and its QR code's address, then a TV's that asks for the number. */
export type SignInMessage = { page: string; code?: string; link?: string } | { number: true };

export type ConsentKind = 'camera' | 'microphone' | 'location';

/** A project this device opened, as the note of the projects opened keeps it, with the kinds its user answered. */
export interface NotedProject {
    /** The name of the project's origin. */
    id: string;
    name: string;
    account: string;
    consents: Partial<Record<ConsentKind, boolean>>;
}

/** A clearing that ended, with what stays where something does. */
export interface ClearedProject {
    id: string;
    name: string;
    account: string;
    message?: string;
}

export declare const preview: {
    setWords(words: { language: string; words: Record<string, string> }): Promise<void>;
    account(): Promise<SignedIn>;
    useAccount(id: string): Promise<SignedIn>;
    signIn(options?: { onMessage?: (message: SignInMessage) => void; signal?: AbortSignal }): Promise<{ account: Account; keyring: boolean } | null>;
    openSignInPage(): Promise<void>;
    signInNumber(number: number): Promise<void>;
    lookUpTv(code: string, account: string): Promise<{ code: string; label: string; country: string }>;
    decideTv(code: string, account: string, approve: boolean): Promise<{ number: number | null }>;
    signOut(): Promise<{ revoked: boolean; message?: string }>;
    deleteAccount(): Promise<{ message: string }>;
    sessions(workspace?: string): Promise<{ account: Account | null; sessions: ListedSession[]; message: string | null; organizations?: Organization[]; workspace?: string }>;
    check(session: string, options?: { workspace?: string; includePresentation?: boolean; onMessage?: (message: { waiting: string; reason: string }) => void; signal?: AbortSignal }): Promise<CheckedSession>;
    /** On a supported Android headset the user may allow OpenXR for this preview only. */
    open(session: string, options?: { immersive?: boolean }): Promise<{ url: string }>;
    close(): Promise<void>;
    compile(project: { files: Record<string, string>; packages: string[] }): Promise<{ status: number; [member: string]: unknown }>;
    removeSnapshot(session: string): Promise<void>;
    projects(): Promise<{ projects: NotedProject[] }>;
    takeBack(id: string, kind: ConsentKind): Promise<void>;
    clearData(id: string): Promise<void>;
    links(): Promise<Array<{ session: string } | { tv: string } | { message: string }>>;
    ended(): Promise<Array<{ message?: string }>>;
    cleared(): Promise<ClearedProject[]>;
};
