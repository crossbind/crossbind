import fs from 'node:fs';
import path from 'node:path';

// One publisher call for Linux and Windows directories. macOS bundles need their own link policy.
export const takes = { any: { form: { linux: 'app', windows: 'app' } } };

export function id(value, name) {
    if (!Number.isInteger(value) || value < 1 || value > 0xffffffff) throw new Error('Invalid Steam ' + name);
    return value;
}

export function inside(parent, child) {
    const relative = path.relative(parent, child);
    return !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep);
}

export function depotEntry(file) {
    const stat = fs.lstatSync(file);
    if (!stat.isDirectory() && !stat.isFile()) throw new Error('Steam depots require regular files and directories.');
    const name = path.basename(file);
    if (/^(config\.vdf|loginusers\.vdf|ssfn\d+|\.env(?:\..*)?|\.npmrc|.*\.(key|pem|p12|pfx))$/i.test(name)) {
        throw new Error('Possible credentials in Steam depot.');
    }
    if (/^(?:node_modules|\.git|\.crossbind)$/i.test(name) || /[\\:*?"<>|\p{Cc}]/u.test(name)) throw new Error('Unsafe Steam depot filename.');
    return stat;
}

export function copyApp(source, destination) {
    let files = 0;
    fs.cpSync(source, destination, {
        recursive: true,
        filter(file) {
            if (depotEntry(file).isFile()) files++;
            return true;
        },
    });
    if (!files) throw new Error('Empty Steam depot.');
}

// Valve's single-script format: https://partner.steamgames.com/doc/sdk/uploading
// Only validated IDs and machine names enter the script. The publisher's settings stay out.
export function writeSteamPreview({ project, files, work }, { appId, depots, ...other }) {
    id(appId, 'AppID');
    if (Object.keys(other).length) throw new Error('Steam previews accept only appId and depots.');
    if (!files.length || !depots) throw new Error('Missing Steam depots.');
    const root = fs.realpathSync(project.root);
    const folder = fs.realpathSync(work);
    if (root === folder || !inside(root, folder)) throw new Error('Expected a Steam work folder in the project.');
    const used = new Set();
    const sources = new Map();
    for (const { form, platform, arch, file } of files) {
        if (form !== 'app' || !Object.keys(takes.any.form).includes(platform) || !['x64', 'arm64'].includes(arch)) {
            throw new Error('Expected a Linux or Windows app for a single architecture.');
        }
        const target = platform + '-' + arch;
        if (!Object.hasOwn(depots, target)) throw new Error('Missing Steam depot for ' + target);
        const depot = id(depots[target], 'DepotID');
        if (sources.has(target) || used.has(depot)) throw new Error('Duplicate Steam target or DepotID.');
        const source = fs.realpathSync(file);
        if (!fs.lstatSync(file).isDirectory() || !inside(root, source) || inside(source, folder) || inside(folder, source)) {
            throw new Error('Expected an app directory in the project outside the Steam work folder.');
        }
        if ([...sources.values()].some(one => one.source === source)) throw new Error('Duplicate Steam app directory.');
        sources.set(target, { source, depot });
        used.add(depot);
    }
    if (sources.size !== Object.keys(depots).length) throw new Error('Missing app for a configured Steam depot.');

    // Never merge with a previous preview or include an unrelated file from its content directory.
    const preview = fs.mkdtempSync(path.join(folder, 'steam-'));
    try {
        fs.mkdirSync(path.join(preview, 'output'));
        const mappings = [];
        for (const [target, { source, depot }] of sources) {
            copyApp(source, path.join(preview, 'content', target));
            mappings.push(`        "${depot}"
        {
            "FileMapping"
            {
                "LocalPath" "${target}/*"
                "DepotPath" "."
                "Recursive" "1"
            }
        }`);
        }
        const script = path.join(preview, `app_build_${appId}.vdf`);
        fs.writeFileSync(script, `"AppBuild"
{
    "AppID" "${appId}"
    "Preview" "1"
    "ContentRoot" "content"
    "BuildOutput" "output"
    "Depots"
    {
${mappings.join('\n')}
    }
}
`);
        return script;
    } catch (error) {
        fs.rmSync(preview, { recursive: true, force: true });
        throw error;
    }
}
