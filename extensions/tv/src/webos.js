import fs from 'node:fs';
import path from 'node:path';

export function ipk({ directory, context: { work, run }, text, members, requireFile, addIcon }) {
    const app = JSON.parse(text);
    if (typeof app?.id !== 'string' || !/^[a-z][a-z0-9-]*(?:\.[a-z0-9-]+)*$/.test(app.id)
        || typeof app.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(app.version) || app.type !== 'web') {
        throw new Error('Invalid webOS TV package identity or type.');
    }
    // Keep the project's explicit file list authoritative. ares-package applies
    // its own exclusions to entire subdirectories as well as individual files.
    if (app.exclude !== undefined && (!Array.isArray(app.exclude) || app.exclude.length)) {
        throw new Error('Remove exclude from appinfo.json and select the TV assets with files.');
    }
    // ares-package treats the dot in package.properties as a regex wildcard, even for directories.
    const excluded = members.find(file => /(?:\.ipk|package.properties)(?:\/|$)/i.test(file));
    if (excluded) throw new Error('ares-package excludes this TV asset. Rename it before packaging: ' + excluded);
    requireFile(app.main);
    addIcon(app.icon, 80);
    if (app.largeIcon !== undefined) addIcon(app.largeIcon, 130);
    for (const key of ['bgImage', 'splashBackground', 'imageForRecents']) {
        if (app[key] !== undefined) requireFile(app[key]);
    }
    let profile;
    try {
        profile = run(['ares-config', '-c'], { isRead: true, image: null });
    } catch (cause) {
        throw new Error('webOS needs ares-config and ares-package on PATH from @webos-tools/cli.', { cause });
    }
    if (profile.trim() !== 'Current profile set to tv') {
        throw new Error('webOS TV requires the tv profile of ares-config. Select it with ares-config -p tv.');
    }
    // Never mistake an IPK left by an earlier invocation for this one's output.
    using fresh = fs.mkdtempDisposableSync(path.join(work, 'ipk-'));
    const archive = app.id + '_' + app.version + '_all.ipk';
    try {
        run(['ares-package', '--no-minify', '--outdir', fresh.path, directory], { image: null });
    } catch (cause) {
        throw new Error('webOS TV packaging failed. Check ares-package on PATH from @webos-tools/cli.', { cause });
    }
    const result = path.join(fresh.path, archive);
    if (!fs.lstatSync(result, { throwIfNoEntry: false })?.isFile()) throw new Error('Expected ares-package to write ' + archive);
    const info = run(['ares-package', '--info', result], { isRead: true, image: null }).split(/\r?\n/).map(line => line.trim());
    for (const field of ['Package: ' + app.id, 'Version: ' + app.version, 'Architecture: all',
        'id: ' + app.id, 'version: ' + app.version, 'type: web', 'main: ' + app.main]) {
        if (!info.includes(field)) throw new Error('Unexpected webOS TV archive. Expected ' + field);
    }
    fs.renameSync(result, path.join(work, archive));
    return { [archive]: archive };
}
