export interface AppLanguage {
    /** The language to show the page in, one of `languages`. */
    current: string;
    /** The one its user chose for this app, here or in the system's settings, or null while it follows the system. */
    chosen: string | null;
    /** Those of `app({ languages })`, the app's default first. */
    languages: string[];
}

export declare const language: {
    read(): Promise<AppLanguage>;
    /**
     * Keeps the choice of the app's user, or with null has the app follow the system again. The page shows it at once
     * by what this answers; what the system draws, as its dialogs, follows at the app's next start.
     */
    choose(code: string | null): Promise<AppLanguage>;
};
