// Independent check of the display-link driver. Each tick observes the offset
// requested by the previous tick. The presentation layer can still be using the
// previous window at a trim, so only the model has a known coordinate system.
export function checkPagedMotion({ times, offsets, bases, counts, missing }, kind) {
    const stops = [0, 160, 80, 260, 130, 410, 175];
    if (times.length !== offsets.length || times[0] !== 0 || times.at(-1) < 4200)
        throw new Error('Incomplete list motion');
    for (let i = 1; i < times.length; i++) {
        const position = Math.max(0, Math.min(6, (times[i - 1] - 150) * 0.0015));
        const segment = Math.min(5, Math.floor(position));
        const row = stops[segment] + (stops[segment + 1] - stops[segment]) * (position - segment);
        if (!(times[i] > times[i - 1]) || !Number.isFinite(offsets[i]) || Math.abs(offsets[i] - row * 58) > 1)
            throw new Error('List offset mismatch at sample ' + i);
    }
    if (kind !== 'table') return;
    if (bases?.length !== times.length || counts?.length !== times.length || missing?.at(-1) !== 0)
        throw new Error('Incomplete table trace');
    const windows = [];
    for (let i = 0; i < times.length; i++) {
        if (!i || counts[i] !== counts[i - 1] || bases[i] !== bases[i - 1])
            windows.push(bases[i] + '+' + counts[i]);
    }
    if (windows.join(',') !== '0+150,0+300,0+450,150+450,0+450')
        throw new Error('Unexpected table windows ' + windows.join(','));
}
