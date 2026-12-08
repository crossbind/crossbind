// Test clients of the cloud's sign-ins, for the checks run against a crossbind cloud that is up (device-check.mjs,
// compile-check.mjs, session-check.mjs, snapshot-check.mjs). The device sign-in, as `crossbind login` asks: it polls at
// the pace the cloud asks, and sends the number its person reads off the cloud's device page. The crossbind app's
// sign-in in one pass, as the app signs in on Windows and Linux: it waits on a port of 127.0.0.1, prints the page to
// open in a browser on this machine, and trades the code the browser comes back with. They send made-up values of
// their own alone, and print no code, verifier or token.
import { createHash, randomBytes } from 'node:crypto';
import http from 'node:http';
import readline from 'node:readline/promises';

// What the test clients say they are: the account's devices show them as "crossbind app 0.0.0 on macOS 0.0" and
// "crossbind CLI 0.0.0" until the check signs them out.
export const APP_CLIENT = Object.freeze({
    client: 'app', version: '0.0.0', platform: 'macos', os: '0.0',
});
export const CLI_CLIENT = Object.freeze({ client: 'cli', version: '0.0.0' });
const SLOW_DOWN_SECONDS = 5;
const NUMBER = /^\s*([1-9]\d)\s*$/;

const wait = (seconds) => new Promise((resolve) => { setTimeout(resolve, seconds * 1000); });

// The number the page shows, from this terminal or what is piped in: two digits, asked again for anything else. The
// terminal is read from the question on, so that a line piped in before it is not lost.
async function askNumber() {
    for (;;) {
        const terminal = readline.createInterface({ input: process.stdin, output: process.stdout });
        const answer = await terminal.question('the page shows a number once you approve: type it here (one try): ');
        terminal.close();
        const typed = NUMBER.exec(answer);
        if (typed) return Number(typed[1]);
    }
}

export function deviceClient(url) {
    async function call(method, route, { body, token } = {}) {
        const response = await fetch(`${url}${route}`, {
            method,
            headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
            body: body && JSON.stringify(body),
            redirect: 'error',
        });
        return { status: response.status, body: await response.json().catch(() => ({})) };
    }

    // Polls at the pace the cloud asks, the first time at once, so that the code is seen waiting before it is approved;
    // the number goes once, as soon as it is typed.
    async function signIn(started) {
        const answers = [];
        let pace = started.interval;
        let match;
        let atOnce = true;
        for (;;) {
            await wait(atOnce ? 0 : pace);
            atOnce = false;
            const answer = await call('POST', '/v1/device/token', { body: match === undefined ? { device_code: started.device_code } : { device_code: started.device_code, match } });
            answers.push(answer.body.error ?? 'signed in');
            if (answer.status === 200) return { answers, signed: answer.body };
            if (answer.body.error === 'slow_down') {
                pace += SLOW_DOWN_SECONDS;
            } else if (answer.body.error === 'matching_required' && match === undefined) {
                match = await askNumber();
                atOnce = true;
            } else if (answer.body.error !== 'authorization_pending' || match !== undefined) {
                return { answers, refused: answer.body };
            }
        }
    }

    // The crossbind app's sign-in: the page printed for its person, signed in there as `whom`, and the code that comes
    // back to the port traded for the app's token, its state checked first. Its page in the browser says how it ended.
    function appSignIn(whom) {
        const verifier = randomBytes(32).toString('base64url');
        const state = randomBytes(32).toString('base64url');
        return new Promise((resolve, reject) => {
            const loopback = http.createServer(async (request, response) => {
                const back = new URL(request.url, 'http://127.0.0.1');
                if (back.pathname !== '/signed-in') return response.writeHead(404).end();
                loopback.close();
                const traded = back.searchParams.get('state') === state
                    ? await call('POST', '/v1/app/token', { body: { code: back.searchParams.get('code'), code_verifier: verifier, ...APP_CLIENT } })
                    : { status: 400, body: { error_description: 'The page came back with another sign-in\'s state.' } };
                const words = traded.status === 200 ? 'Signed in. You can close this tab.' : traded.body.error_description;
                response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(`crossbind: ${words}`);
                return resolve(traded.status === 200 ? { signed: traded.body } : { refused: traded.body });
            });
            loopback.on('error', reject);
            loopback.listen(0, '127.0.0.1', () => {
                const page = new URL('/app/sign-in', url);
                page.search = new URLSearchParams({
                    code_challenge_method: 'S256', code_challenge: createHash('sha256').update(verifier).digest('base64url'), state, redirect_uri: `http://127.0.0.1:${loopback.address().port}/signed-in`,
                }).toString();
                process.stdout.write(`open ${page.href} in a browser on this machine, signed in as ${whom}\n`);
            });
        });
    }

    return { call, signIn, appSignIn };
}
