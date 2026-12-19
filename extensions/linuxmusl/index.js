import { linux } from '@crossbind/extension-linux';

export default (options = {}) => ({
    name: 'linuxmusl', contract: 13, root: import.meta.dirname, options,
    platform: linux('musl', 'alpine-linux-musl'),
});
