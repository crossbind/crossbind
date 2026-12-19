export const profiles = ['--pcm', '--pcm-worker', '--pcm-clone', '--pcm-wasm'];

export function checkPcmReport(report, profile) {
    const mode = profile === '--pcm' ? undefined : profile.slice('--pcm-'.length);
    if (!profiles.includes(profile) || report.audio?.length !== 2 || report.mode !== mode || report.orders?.length !== 24) {
        throw Error('Incomplete PCM checks');
    }
    for (const [i, row] of report.audio.entries()) {
        const slot = mode === 'wasm' ? 'wasm' : 'js';
        if (mode === 'wasm') {
            for (const [field, keys] of [['stages', ['write', 'kernel', 'read', 'total']], ['groups', ['separate', 'grouped']]]) {
                const entry = report[field]?.[i];
                if (entry?.frames !== row.frames || keys.some(k => entry.us[k]?.samples.length !== 20)) {
                    throw Error('Incomplete PCM timings');
                }
            }
        }
        if (row.frames !== [128, 4096][i] || row.groupUs[slot]?.samples.length !== 24 ||
            (mode && mode !== 'wasm' && (row.workerMs?.length !== 24 || !row.workerMs.every(Number.isFinite)))) {
            throw Error('Incomplete PCM samples');
        }
    }
}
