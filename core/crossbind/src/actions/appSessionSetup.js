import integrationApi from '../integration/api.js';
import { previewPort } from '../utils/previewAddress.js';

const EVERY_ADDRESS = [true, '0.0.0.0', '::'];
// The options of the command line the session itself takes.
export const SESSION_OPTIONS = ['port', 'host'];

// The app's platform and device as the command line set them for the tool, which the app's session and a publish in
// this process read from its environment, as the tool reads them from its own.
export function takeAppEnv(env) {
    Object.entries(env).filter(([key]) => key.startsWith('CROSSBIND_APP_')).forEach(([key, value]) => {
        process.env[key] = value;
    });
}

// An option of the tool's on the command line, `--port 3000` or `--port=3000`: its value, true where it stands bare.
export function optionOf(args, name) {
    const flag = `--${name}`;
    const at = args.findIndex((arg) => arg === flag || arg.startsWith(`${flag}=`));
    if (at === -1) return undefined;
    if (args[at] !== flag) return args[at].slice(flag.length + 1);
    const next = args[at + 1];
    return next === undefined || next.startsWith('-') ? true : next;
}

// The command line without the options named, each with its value, as optionOf reads it.
export function withoutOptions(args, names) {
    const flags = names.map((name) => `--${name}`);
    const isValueOf = (at) => at > 0 && flags.includes(args[at - 1]) && !args[at].startsWith('-');
    return args.filter((arg, at) => !flags.some((flag) => arg === flag || arg.startsWith(`${flag}=`)) && !isValueOf(at));
}

// The app's session in crossbind's own process, begun, for a dev server on the port crossbind picks: the one the command
// line's --port names, or the first free one from 5173. An iPhone or iPad reaches the server at the address the session
// names, which the server then listens on; `at` is where crossbind asks whether it listens.
export async function openAppSession(args, end) {
    const session = integrationApi().app.dev({ invalidate: () => {}, end, error: (message) => console.error(message) });
    const requested = optionOf(args, 'host');
    const host = session.host(requested);
    const listen = host === true ? '0.0.0.0' : host;
    const at = [host, requested].find((value) => typeof value === 'string' && !EVERY_ADDRESS.includes(value)) ?? 'localhost';
    const asked = optionOf(args, 'port');
    const port = await previewPort(at, typeof asked === 'string' ? asked : undefined);
    session.begin();
    return { session, port, listen, at };
}
