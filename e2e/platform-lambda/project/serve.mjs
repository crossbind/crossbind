import { handler, InputError } from './index.mjs';

// GET /api/native?message=hello&value=21. Each invocation owns its request and response.
export default async function serve(request, response) {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (request.method !== 'GET') {
        response.writeHead(405, { Allow: 'GET' });
        return response.end(JSON.stringify({ error: 'Expected GET.' }));
    }
    const params = new URL('http://localhost' + request.url).searchParams;
    const value = params.get('value');
    try {
        const result = await handler({
            message: params.get('message'), minimumNode: params.get('minimumNode'),
            value: /^-?\d+$/.test(value) ? Number(value) : NaN,
        });
        response.end(JSON.stringify(result));
    } catch (error) {
        const invalid = error instanceof InputError;
        response.writeHead(invalid ? 400 : 500);
        response.end(JSON.stringify({ error: invalid ? 'Invalid message or value.' : 'Native call failed.' }));
    }
}
