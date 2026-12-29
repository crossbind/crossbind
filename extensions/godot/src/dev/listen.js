import { once } from 'node:events';
import net from 'node:net';

// A server for this computer alone, which a device reaches through adb.
export default async function listen(onSocket) {
    const sockets = new Set();
    const server = net.createServer((socket) => {
        sockets.add(socket);
        socket.once('close', () => sockets.delete(socket));
        // A game that ends leaves its sockets open. Its session says that it ended.
        socket.on('error', () => {});
        onSocket(socket);
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return {
        port: server.address().port,
        close() {
            server.close();
            sockets.forEach((socket) => socket.destroy());
        },
    };
}
