import { now } from './clock.js';
import { ago } from './format.js';
import { words } from './words.js';

const { status } = words;
const BUILDS = {
    running: () => ({ tone: 'live', text: status.running }),
    failed: () => ({ tone: 'bad', text: status.failed }),
    interrupted: () => ({ tone: 'bad', text: status.interrupted }),
    succeeded: (build, at) => ({ tone: 'idle', text: status.built(ago(build.at, at)) }),
};

// What matters about a project now, in one line, with the tone of its dot: live, idle or bad.
export function statusOf({ kind, shared, edited, build }, at = now()) {
    if (kind === 'library') return BUILDS[build.state](build, at);
    if (kind === 'new') return { tone: 'idle', text: status.empty };
    return shared > at ? { tone: 'live', text: status.live } : { tone: 'idle', text: status.edited(ago(edited, at)) };
}
