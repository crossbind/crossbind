import { hostOf } from './appProject.js';
import state from '../state/index.js';

// Whether this run builds an app: crossbind app says so to the bundler it starts, CROSSBIND_APP_PLATFORM names an app's
// platform, or the project is an app alone by target.output. Without any of these a bundler plugin builds what a
// browser loads, so one project makes both by the command that builds it.
export default function isAppBuild(env = process.env) {
    return state.buildingApp === true || env.CROSSBIND_APP_BUILD === '1' || Boolean(env.CROSSBIND_APP_PLATFORM)
        || Object.hasOwn(hostOf(state.config.extensions)?.outputs ?? {}, state.config.target?.output);
}

export async function withAppBuild(build) {
    const previous = state.buildingApp;
    state.buildingApp = true;
    try { return await build(); }
    finally { state.buildingApp = previous; }
}
