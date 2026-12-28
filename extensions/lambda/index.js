import { lambda as createLambda } from '@crossbind/extension-node-addon/functions';

export default function lambda(options = {}) {
    return { ...createLambda(options), root: import.meta.dirname };
}
