import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../../landing/release.config.js';
import { execCommandSync } from '../lib/command.mjs';
import { buildExampleDemos } from '../site/build-example-demos.mjs';
import { planAppPreviews } from '../site/capture-app-previews.mjs';

// A cache hit still has to assemble demos.json and check the current npm channel. Only a rebuild
// (which smoke-tests the demo) or a new picture needs Chromium on the runner.
export async function prepareLandingDemos({ demos, apps }, { build, plan, installBrowser }) {
    const options = { channel: config.channel, only: demos };
    let installed = false;
    try {
        await build({ ...options, reuseOnly: true });
    } catch (error) {
        console.error(error.message);
        installBrowser();
        installed = true;
        await build(options);
    }
    // Check the actual records after rebuilding. A changed playground sample needs no new app pictures.
    const { pending, kept } = plan({ only: apps, reuse: true });
    console.error(`App pictures: ${kept} cached, ${pending} to capture.`);
    if (pending && !installed) installBrowser();
    return pending;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const demos = process.env.DEMOS?.split(',');
    const apps = demos ? (process.env.APPS || '').split(',').filter(Boolean) : undefined;
    const pending = await prepareLandingDemos(
        { demos, apps },
        {
            build: buildExampleDemos,
            plan: planAppPreviews,
            installBrowser: () => execCommandSync('pnpm', ['exec', 'playwright', 'install', '--with-deps', 'chromium'], { stdio: 'inherit' }),
        },
    );
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `capture=${pending > 0}\n`);
}
