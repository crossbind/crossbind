import { signIn } from './signIn.js';

const expired = 'The sign-in ran out after 30 minutes. Start again.';
const signedOut = 'Sign in to compile your own C++ and Rust. The samples run as they are.';
const noList = "Projects needs the network to read your account's list.";

// Project credentials and snapshot keys stay in the native host in Lab. Keep
// exactly the same distinction between listed and private fields here.
function listed(session) {
    const { id, source, project, createdAt, addresses, version } = session ?? {};
    if (typeof id !== 'string' || typeof project?.name !== 'string' || typeof createdAt !== 'string') return null;
    if (source === 'dev' ? typeof addresses?.[0] !== 'string' : source !== 'snapshot' || !Number.isInteger(version)) return null;
    return {
        id, source, project: { name: project.name }, createdAt,
        ...(source === 'dev' ? { on: addresses[0] } : { version, opened: null }),
    };
}

async function read(req) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size > 1024 * 1024 + 1024) throw new Error('crossbind: a compile sends 1 MiB at most.');
        chunks.push(chunk);
    }
    try { return JSON.parse(Buffer.concat(chunks).toString()); }
    catch { throw new Error('crossbind: invalid Lab request.'); }
}

// Only Lab gets these routes. Its browser sessions never read, save or replace
// this machine's CLI login. A device in a tab keeps an opaque handle on reload.
export function labAccounts({ api, version, projects = true }) {
    const devices = new Map();
    const attempts = new Map();
    const access = (token, path, method = 'GET', body) => fetch(api + path, {
        method, body, redirect: 'error',
        headers: { authorization: 'Bearer ' + token, ...(body && { 'content-type': 'application/json' }) },
        signal: AbortSignal.timeout(method === 'DELETE' ? 3000 : 120000),
    });
    const revoke = token => access(token, '/v1/token', 'DELETE')
        .then(response => response.ok || response.status === 401, () => false);

    async function invoke(key, { name, platform, language, options }, res) {
        const accounts = devices.get(key) ?? [];
        const [current] = accounts;
        const state = () => ({
            account: accounts[0]?.account ?? null, accounts: accounts.map(entry => entry.account), cloud: api, keyring: false,
        });
        if (name === 'account') return state();
        if (name === 'signIn') {
            if (!['ios', 'android', 'macos', 'linux', 'windows'].includes(platform)) throw new Error('Unknown platform.');
            attempts.get(key)?.abort();
            const controller = new AbortController();
            attempts.set(key, controller);
            const cancel = () => controller.abort();
            res.once('close', cancel);
            const timer = setTimeout(() => controller.abort(new Error(expired)), 30 * 60 * 1000);
            try {
                const signed = await signIn({
                    api, version, platform, language, signal: controller.signal, revoke,
                    page: page => res.write(JSON.stringify({ page }) + '\n'),
                });
                if (!signed) return null;
                if (controller.signal.aborted) {
                    await revoke(signed.token);
                    return null;
                }
                const all = [signed, ...accounts];
                const keep = all.filter((entry, i) => !i || entry.account.id !== signed.account.id).slice(0, 5);
                devices.set(key, keep);
                for (const old of accounts) if (!keep.includes(old)) void revoke(old.token);
                return { account: signed.account, keyring: false };
            } finally {
                clearTimeout(timer);
                res.off('close', cancel);
                if (attempts.get(key) === controller) attempts.delete(key);
            }
        }
        if (name === 'useAccount') {
            const index = accounts.findIndex(entry => entry.account.id === options.account);
            if (index < 0) throw new Error('This account is signed out.');
            accounts.unshift(...accounts.splice(index, 1));
            return state();
        }
        if (name === 'signOut') {
            accounts.shift();
            if (!accounts.length) devices.delete(key);
            const revoked = !current || await revoke(current.token);
            return revoked ? { revoked } : { revoked, message: "The token could not be revoked. Sign it out on your account's page, under Devices." };
        }
        if (name !== 'compile' && (name !== 'sessions' || !projects)) throw new Error('Unknown Lab request.');
        const empty = { account: null, sessions: [], message: null };
        const compile = name === 'compile';
        if (!current) {
            if (!compile) return empty;
            throw new Error(signedOut);
        }
        const body = compile && JSON.stringify({ files: options.files, packages: options.packages });
        if (body && Buffer.byteLength(body) > 1024 * 1024) throw new Error('crossbind: a compile sends 1 MiB at most.');
        const response = await (compile ? access(current.token, '/playground/compile', 'POST', body)
            : access(current.token, '/v1/sessions')).catch(() => null);
        if (!response) throw new Error(compile ? 'Compiling needs the network. The samples run as they are.' : noList);
        if (response.status === 401) {
            const kept = devices.get(key);
            if (kept?.includes(current)) kept.splice(kept.indexOf(current), 1);
            if (!compile) return empty;
            throw new Error(signedOut);
        }
        const answer = await response.json().catch(() => ({}));
        if (compile) return { status: response.status, ...answer };
        if (!response.ok || !Array.isArray(answer.sessions)) throw new Error(noList);
        return { account: current.account, sessions: answer.sessions.map(listed).filter(Boolean), message: null };
    }

    return {
        async handle(req, res) {
            const key = req.headers['x-crossbind-device'];
            if (!/^[a-f0-9-]{36}$/.test(key ?? '')) return res.writeHead(400).end();
            res.setHeader('Content-Type', 'application/x-ndjson');
            res.setHeader('Cache-Control', 'no-store');
            try {
                const request = await read(req);
                if (res.destroyed) return;
                const result = await invoke(key, request, res);
                res.end(JSON.stringify({ result }));
            } catch (error) {
                if (!res.destroyed) res.end(JSON.stringify({ error: error.message }));
            }
        },
        async close() {
            attempts.forEach(controller => controller.abort());
            const tokens = [...devices.values()].flat().map(entry => entry.token);
            devices.clear();
            await Promise.all(tokens.map(revoke));
        },
    };
}
