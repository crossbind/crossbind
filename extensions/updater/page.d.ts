/** A newer version of the app or of its page, which updater's url or pageUrl in crossbind.config.js offers. */
export interface Update {
    version: string;
}

/** One check or install runs at a time, and another rejects meanwhile. */
export declare const updater: {
    /** Says that this page works, which an update of the page has 10 seconds in front to do: without it, the page before comes back. It does nothing in the page the app came with and in an app without updates. */
    ready(): Promise<void>;
    /** The version updater's url or pageUrl offers when it is newer than the app's, or null. */
    check(): Promise<Update | null>;
    /** Downloads that version, checks that the key of updater's publicKey signed it and installs it: in place of the app, which then quits and opens the new version, or of its page, which every window then shows. With restart: false the new page shows from the app's next start on; an app that updates as a whole rejects that. It rejects when that fails. */
    install(options?: { restart?: boolean }): Promise<void>;
};
