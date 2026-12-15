import fs from 'node:fs';
import path from 'node:path';
import { iconIco } from 'crossbind/kit';
import { WINDOWS_KEY, windowsSigner } from '@crossbind/extension-windows/signing';

// The script NSIS builds a setup program from, which a Windows app's updater runs with /S /UPDATE /D=<its folder>.
const SCRIPT = path.join(import.meta.dirname, 'installer.nsi');

// The name a Windows app's setup program gives its Start menu shortcut and folder, which Windows takes as a file name.
export function windowsName(label) {
    if (/[<>:/|?*]|[ .]$/.test(label)) {
        throw new Error(`crossbind: ${JSON.stringify(label)}, the name of a Windows app's Start menu shortcut and folder, is no file name Windows takes, which holds none of < > : / | ? * and ends in neither a space nor a dot. Change app({ name }) in crossbind.config.js.`);
    }
    return label;
}

// A Windows setup program reads a dollar sign in its text as the start of a variable.
const nsisText = (text) => text.replaceAll('$', () => '$$');

// package.json's author as the apps Settings lists show a publisher: its name alone, which comes before the email and
// URL npm's "Name <email> (url)" gives.
export function publisherOf(author) {
    if (typeof author !== 'string') return author?.name?.trim() || null;
    const ends = ['<', '('].map((mark) => author.indexOf(mark)).filter((index) => index >= 0);
    return author.slice(0, Math.min(author.length, ...ends)).trim() || null;
}

// The schemes a Windows app's setup program registers, as a macro that calls the one it is given on each.
const schemesMacro = (schemes) => ['!macro CROSSBIND_URL_SCHEMES DO', ...schemes.map((scheme) => `  !insertmacro \${DO} "${scheme}"`), '!macroend', ''].join('\n');
// The extensions of the files it opens, each with its type's name, in a string of the script's, which takes a quote as
// $\", as a macro that calls the one it is given on each.
export const fileTypesMacro = (fileTypes) => ['!macro CROSSBIND_FILE_TYPES DO', ...fileTypes.flatMap(({ name, extensions }) => extensions
    .map((ending) => `  !insertmacro \${DO} "${ending}" "${nsisText(name).replaceAll('"', '$\\"')}"`)), '!macroend', ''].join('\n');

// crossbind's installer of a Windows app: its setup program, which NSIS builds in the windows image; with a key in the
// environment, the script that signs the app signs it and its uninstaller as NSIS writes them. The name of its shortcut
// and folder stops a build that could not make it before anything compiles.
export default function nsis() {
    return {
        name: 'nsis',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        settings: WINDOWS_KEY,
        packager: {
            from: { windows: 'app' },
            makes: 'nsis',
            needs: { id: { why: 'Windows knows an installed app by its id' } },
            bundled: [{
                name: 'nsis',
                version: '3.11',
                license: 'Zlib AND MIT',
                file: 'third_party/nsis/LICENSE',
                source: 'https://sources.debian.org/src/nsis/3.11-1/',
                notes: "the installer stub and plugins the app's setup program carries, from Debian's nsis in the windows toolchain image: zlib/libpng, but for the System plugin's Call.S, MIT",
            }],
            check({ product }) {
                windowsName(product.name);
            },
            make({ file: app, name, product, settings, work, run }) {
                const { icon, urlSchemes: schemes = [], fileTypes = [] } = product;
                const iconFile = `${work}/${name}.ico`;
                if (icon) fs.writeFileSync(iconFile, iconIco(icon));
                const schemesFile = `${work}/${name}.schemes.nsh`;
                if (schemes.length > 0) fs.writeFileSync(schemesFile, schemesMacro(schemes));
                const fileTypesFile = `${work}/${name}.filetypes.nsh`;
                if (fileTypes.length > 0) fs.writeFileSync(fileTypesFile, fileTypesMacro(fileTypes));
                const signer = windowsSigner(settings);
                const publisher = publisherOf(product.author);
                run([
                    'makensis', '-V2', '-INPUTCHARSET', 'UTF8',
                    `-DNAME=${nsisText(windowsName(product.name))}`,
                    `-DEXE=${nsisText(product.executable)}`,
                    `-DID=${product.id}`,
                    `-DVERSION=${nsisText(product.version)}`,
                    `-DAPP=${app}`,
                    `-DOUTFILE=${work}/${name}-setup.exe`,
                    ...(publisher ? [`-DPUBLISHER=${nsisText(publisher).replaceAll('"', '$\\"')}`] : []),
                    ...(icon ? [`-DICON=${iconFile}`] : []),
                    ...(schemes.length > 0 ? [`-DSCHEMES=${schemesFile}`] : []),
                    ...(fileTypes.length > 0 ? [`-DFILETYPES=${fileTypesFile}`] : []),
                    ...(signer ? [`-DSIGNER=${signer.script}`] : []),
                    SCRIPT,
                ], signer?.options);
                return [`${work}/${name}-setup.exe`];
            },
        },
    };
}
