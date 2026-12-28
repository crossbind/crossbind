import { vercel as createFunction } from '@crossbind/extension-node-addon/functions';

export default function vercel(options = {}) {
    return { ...createFunction(options), root: import.meta.dirname };
}
