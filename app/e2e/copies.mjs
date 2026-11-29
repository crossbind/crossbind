// The test build's own processes among those of the app's name: a desktop's whose command starts with its executable,
// an MSIX's under its package's location, so that an app its user installed, running beside a run, is none of them.
// Windows' paths are blind to case.
export function ownPids(processes, place, { isCaseBlind = false } = {}) {
    const fold = (text) => (isCaseBlind ? text.toLowerCase() : text);
    return processes.filter(({ path }) => typeof path === 'string' && fold(path).startsWith(fold(place))).map(({ pid }) => pid);
}
