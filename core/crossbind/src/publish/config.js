// Outside a project, config only needs the bundled settings. Keep the build and
// distribution commands out of the startup path of each config invocation.
import { crossbindExtensions } from '../utils/crossbindExtensions.js';
import { machine } from './settings.js';
import { stop } from './terminal.js';

export function addConfig(program, extensions = crossbindExtensions()) {
    program.command('config [action] [name] [value]').allowUnknownOption().description('show machine settings, set one or delete it')
        .action((action, name, value) => configure(machine(extensions), action, name, value));
}

const CHANGES = ['set', 'delete'];

async function configure(machine, action, name, value) {
    const { shownOf, declared, deleteSetting, fileOfKey, placeOf, saveSettings, terminal } = machine;
    const described = (name, { by, one }) => {
        const shown = shownOf(name);
        return `${name} (${by.join(', ')}): ${one.help}${shown === null ? '' : `\n    ${shown}`}`;
    };

    if (!action && (name || value) || action === 'delete' && value !== undefined) stop('unexpected argument to config.');
    const all = declared;
    if (!action) return [...all].forEach(([each, of]) => console.log(described(each, of)));
    if (!CHANGES.includes(action)) stop(`crossbind config takes ${CHANGES.join(' or ')}, or nothing, which shows every setting, not ${action}.`);
    const { one } = all.get(name) ?? stop(`Configuration ${name} is not available. crossbind config shows those there are.`);
    if (action === 'delete') {
        const { wasSet, file } = deleteSetting(name);
        return console.log(wasSet ? `crossbind: ${name} is gone.${file ? ` Its file stays, ${file}.` : ''}` : `crossbind: ${name} was not set here.`);
    }
    if (one.isSecret && value !== undefined) stop(`${name} is a secret, which a command line keeps in the shell's history: crossbind config set ${name} asks for it.`);
    const opens = one.isSecret && fileOfKey(name);
    if (opens && !placeOf(opens)) stop(`${name} opens ${opens}, which is not set here: set that first.`);
    const given = value ?? (terminal ? await (one.isSecret ? terminal.askHidden(`${name}: `) : terminal.ask(`${name}: `)) : null);
    if (!given) stop(`crossbind config set ${name} takes its value${one.isSecret ? ` on a terminal. Elsewhere set CROSSBIND_${name}` : ''}.`);
    const [missed] = await saveSettings({ [name]: given });
    if (missed) stop(`no keychain here keeps ${name}: set CROSSBIND_${name} where a build or a store reads it.`);
}
