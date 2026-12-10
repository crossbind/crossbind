import { installCommand } from '../../data.js';

export default {
    slug: 'nextjs',
    title: 'Next.js',
    description: 'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.',
    lede: 'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        {
            type: 'code',
            file: 'next.config.mjs',
            code: `import crossbind from 'crossbind';

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default crossbind(nextConfig);`,
        },
        {
            type: 'p',
            text: 'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.',
        },
        { type: 'p', text: 'Call the C++ from a client component, `initNative()` in an effect:' },
        {
            type: 'code',
            file: 'app/page.jsx',
            code: `'use client';

import { useEffect, useState } from 'react';
import { initNative, Native } from '../src/native/native.h';

export default function Page() {
    const [result, setResult] = useState('');
    useEffect(() => {
        initNative().then(() => setResult(Native.sample()));
    }, []);
    return <p>{result}</p>;
}`,
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx next dev                       # Turbopack; --webpack for webpack
npx next build && npx next start`,
        },

        { type: 'h2', id: 'adds', text: 'What the wrapper adds' },
        {
            type: 'ul',
            items: [
                '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.',
                '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.',
                'A multithreaded page, with `target.runtime: \'mt\'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: \'export\'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).',
            ],
        },
        {
            type: 'p',
            text: 'Beside your own keys, the wrapper adds Turbopack\'s `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.',
        },

        { type: 'h2', id: 'server', text: 'C++ on the server, and apps' },
        {
            type: 'p',
            text: 'The wrapper builds the browser\'s wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site\'s static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.',
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.',
                '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.',
                '`npx next start`: the same page works.',
                'Both again with `--webpack`, if the project builds with webpack.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.',
                '**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies\' headers as the config loads: after adding one, restart `next dev`.',
                '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.',
                '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.',
            ],
        },
    ],
};
