import http from 'node:http';
import { randomBytes } from 'node:crypto';
import { text } from 'node:stream/consumers';

// The fields a page of openUrl's sends the browser back to this machine with, in the address or, where they are long, in
// a form. pageFor gives the page for the address to come back to, whose state turns away whatever else asks this port.
export async function browserAnswer(pageFor, { openUrl, isSignedIn }) {
    const state = randomBytes(16).toString('base64url');
    const server = http.createServer();
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });
    const origin = `http://localhost:${server.address().port}/`;
    const answer = new Promise((resolve, reject) => {
        server.on('request', async (request, response) => {
            const query = new URLSearchParams(request.url.split('?')[1]);
            if (query.get('state') !== state) {
                response.writeHead(400, { connection: 'close' }).end();
                return;
            }
            try {
                const fields = request.method === 'POST' ? new URLSearchParams(await text(request)) : query;
                response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', connection: 'close' })
                    .end(isSignedIn(fields) ? 'crossbind is signed in. Close this tab and go back to the terminal.' : 'crossbind is not signed in. Go back to the terminal.');
                resolve(fields);
            } catch (error) {
                reject(error);
            }
        });
    });
    try {
        openUrl(pageFor({ origin, returnTo: `${origin}?state=${state}` }));
        return await answer;
    } finally {
        server.close();
    }
}
