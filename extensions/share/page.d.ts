export interface ShareOptions {
    text?: string;
    /**
     * Paths of files in the folders `app.paths()` calls `data` and `cache`, as `dialog.open()` gives them too. The app
     * they go to may still read them after the call resolves, so leave them in place.
     */
    files?: readonly string[];
    title?: string;
}

/**
 * Opens the system's share sheet, with text, files or both. The call resolves once the sheet has closed, whether its user
 * shared or not. On Android the app they chose may open over this one, and the call then resolves as they come back.
 */
export function share(options: ShareOptions & ({ text: string } | { files: readonly string[] })): Promise<void>;
