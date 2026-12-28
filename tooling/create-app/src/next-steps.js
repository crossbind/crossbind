// The command that runs one of the project's own bins: npx misses a pnpm project's bins on Windows.
export function binCommand(pm, command) {
    return `${pm === 'pnpm' ? 'pnpm exec' : 'npx'} ${command}`;
}

// Build the post-scaffold "Next steps" from the template's own scripts so we
// never suggest a command the template doesn't define (e.g. `run dev` only
// exists for some web/cloud templates; mobile needs platform-specific setup).
export function runSteps(entry, scripts, pm) {
    const has = (script) => Boolean(scripts[script]);

    if (entry.group === 'Mobile') {
        const launch = `${pm} run ios   # or: ${pm} run android`;
        if (entry.key === 'mobile-services') return [launch];
        if (entry.key === 'mobile-reactnative-expo') return [binCommand(pm, 'expo prebuild'), launch];
        return ['cd ios && pod install && cd ..', launch];
    }
    if (entry.kind === 'lib') return [`${pm} run build`];
    if (entry.group === 'OpenXR') {
        const builds = ['build:android', 'build:windows', 'build:linux'].filter(has).map((script) => `${pm} run ${script}`);
        return builds.length ? [builds.join('\n   # or: ')] : [];
    }
    if (has('dev')) return [`${pm} run dev`];
    if (has('start')) return has('build') ? [`${pm} run build`, `${pm} start`] : [`${pm} start`];
    if (has('preview')) return [`${pm} run build`, `${pm} run preview`];
    if (has('build')) return [`${pm} run build`];
    return [];
}
