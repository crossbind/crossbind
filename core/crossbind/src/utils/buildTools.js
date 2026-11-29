import { rustBuildTool } from './rustTool.js';
import { toolRef } from './toolImages.js';

// The tool images the builds of a platform image's `role` pin: each with its name, which `--without` takes, its pin,
// where it goes, the bins it puts first on the PATH and whether a project needs it. Rust's alone so far.
export const buildTools = (role) => [rustBuildTool(role)].filter(Boolean);

// What a runner of `role` holds: every tool its builds pin, but the ones `without` names.
export function runnerTools(role, without = []) {
    const tools = buildTools(role);
    const unknown = without.filter((name) => !tools.some((tool) => tool.name === name));
    if (unknown.length > 0) {
        const pinned = tools.length > 0 ? `; they pin ${tools.map((tool) => tool.name).join(', ')}` : '';
        throw new Error(`crossbind: --without names ${unknown.join(', ')}, which no build of the ${role} image pins${pinned}.`);
    }
    return tools.filter((tool) => !without.includes(tool.name));
}

// Each tool's name and reference, as a runner tells them (CROSSBIND_RUNNER_TOOLS) and a step names them.
export const toolRefs = (tools) => Object.fromEntries(tools.map((tool) => [tool.name, toolRef(tool.pin)]));
