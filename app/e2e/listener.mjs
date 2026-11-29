import { createSocket } from 'node:dgram';
import { createServer } from 'node:http';
import { createServer as createTcpServer } from 'node:net';
import { WAYS } from './test-build.mjs';

// The run's own listener on the loopback for the frame's probe (e2e/probe.mjs): what reaches it of each way off the device,
// as { way, agent, at }. HTTP by its path, with the agent that asked; a peer connection's TURN server and a preconnect by
// a TCP connection to their port; its STUN server by a datagram to its port. The frame's and the page's own apart.
export async function listenForWays() {
    const heard = [];
    const note = (way, agent) => heard.push({ way, agent, at: Date.now() });
    const http = createServer((asked, answer) => {
        note(`http ${new URL(asked.url, 'http://listener').pathname}`, asked.headers['user-agent'] ?? '');
        answer.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'access-control-allow-origin': '*' })
            .end('<!doctype html><meta charset="utf-8"><title>crossbind app run</title><p>The run of the crossbind app heard this.</p>');
    });
    const connections = Object.entries({ turn: WAYS.turn, turnPage: WAYS.turnPage, preconnect: WAYS.preconnect, preconnectPage: WAYS.preconnectPage })
        .map(([way, port]) => ({ port, server: createTcpServer((socket) => { note(way); socket.destroy(); }) }));
    const datagrams = Object.entries({ stun: WAYS.stun, stunPage: WAYS.stunPage })
        .map(([way, port]) => ({ port, socket: createSocket('udp4').on('message', () => note(way)) }));
    const listening = (server, port) => new Promise((done, fail) => {
        server.once('error', fail);
        server.listen(port, '127.0.0.1', done);
    });
    await listening(http, WAYS.http);
    for (const { server, port } of connections) await listening(server, port);
    for (const { socket, port } of datagrams) {
        await new Promise((done, fail) => {
            socket.once('error', fail);
            socket.bind(port, '127.0.0.1', done);
        });
    }
    return {
        heard,
        close() {
            http.close();
            connections.forEach(({ server }) => server.close());
            datagrams.forEach(({ socket }) => socket.close());
        },
    };
}
