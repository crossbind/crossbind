// crossbind/app's types as an app's page has them, with what crossbind's own extensions give it, which a TypeScript app
// reads with /// <reference types="@crossbind/extension-app/app" />, as vite/client's are read.
declare module 'crossbind/app' {
    import type { app as files } from '@crossbind/extension-files/page';
    import type { app as links } from '@crossbind/extension-links/page';
    import type { app as ownApp } from 'crossbind/app/core';
    // Each adds the events it sends to those of crossbind/app/core.
    import type {} from '@crossbind/extension-instance/page';
    import type {} from '@crossbind/extension-page-drops/page';
    import type {} from '@crossbind/extension-power/page';

    export * from 'crossbind/app/core';
    export * from '@crossbind/extension-back/page';
    export * from '@crossbind/extension-dialog/page';
    export * from '@crossbind/extension-menu/page';
    export * from '@crossbind/extension-shell/page';
    export type { OpenFiles } from '@crossbind/extension-files/page';
    export type { SecondInstance } from '@crossbind/extension-instance/page';
    export type { OpenUrl } from '@crossbind/extension-links/page';
    export type { PageDrop } from '@crossbind/extension-page-drops/page';

    export const app: typeof ownApp & typeof files & typeof links;
}

// The platform the page is built for, which the integration of the tool that builds it sets, so the build leaves out
// the others' code. Each declaration is as @types/node's, which it merges with where the page has them.
declare namespace NodeJS {
    interface ProcessEnv {
        readonly CROSSBIND_APP_PLATFORM?: 'macos' | 'windows' | 'linux' | 'ios' | 'android';
    }
    interface Process {
        env: ProcessEnv;
    }
}
declare var process: NodeJS.Process;

declare module '@crossbind/extension-app/page' {
    export * from 'crossbind/app';
}
