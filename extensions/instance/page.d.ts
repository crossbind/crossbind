import type { Launch } from '@crossbind/core-app-page';

/** What the event second-instance carries: a later launch. */
export type SecondInstance = Launch;

declare module '@crossbind/core-app-page' {
    interface AppEvents {
        /** Calls listener with each later launch of a desktop app that instance({ single: true }) keeps to one instance, which brings its window to the front as far as the system lets it, until the function it returns is called. */
        'second-instance': SecondInstance;
    }
}
