import { invoke } from '@crossbind/core-app-page';

const plainObject = (value) => value !== null && typeof value === 'object'
    && [Object.prototype, null].includes(Object.getPrototypeOf(value));

function jsonValue(value, firestore, depth = 0) {
    if (depth > 20) return false;
    if (value === null || typeof value === 'boolean' || typeof value === 'string' || Number.isFinite(value)) return true;
    const child = (item) => jsonValue(item, firestore, depth + 1);
    if (Array.isArray(value)) return value.every((item) => !(firestore && Array.isArray(item)) && child(item));
    return plainObject(value) && Object.values(value).every(child);
}

const pathParts = (value) => value.split('/').every((part) => part && part !== '.' && part !== '..');

function valid(value, type) {
    if (type === 'boolean') return typeof value === 'boolean';
    if (type === 'text') return typeof value === 'string';
    if (type === 'impact') return ['light', 'medium', 'heavy'].includes(value);
    if (type === 'timestamp') return Number.isSafeInteger(value) && value > Date.now() && value < 8640000000000000;
    if (type === 'integer') return Number.isSafeInteger(value);
    if (type === 'strings') return Array.isArray(value) && value.length > 0 && [...value].every((item) => typeof item === 'string' && item);
    if (type === 'object' || type === 'fields') return plainObject(value) && jsonValue(value, type === 'fields');
    if (typeof value !== 'string' || !value.length) return false;
    switch (type) {
        case 'string': return true;
        case 'path': return pathParts(value);
        case 'document': return pathParts(value) && value.split('/').length % 2 === 0;
        case 'bucket': return /^[a-z0-9][a-z0-9._-]+[a-z0-9]$/.test(value);
        case 'base64': {
            const size = value.length / 4 * 3 - (value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0);
            return size <= 4 * 1024 * 1024 && value.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(value);
        }
        case 'function': return /^[a-zA-Z][\w-]*$/.test(value);
        case 'region': return /^[a-z]+(?:-[a-z]+)+\d+$/.test(value);
        case 'trace':
        case 'metric': return !value.startsWith('_') && value.trim() === value && value.length <= 100;
        case 'https': return /^https:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i.test(value);
        default: return false;
    }
}

// Only pass named options to the native SDK. Keep tokens, passwords and keys out of diagnostics.
function argumentsFor(name, fields, options) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw new TypeError(`${name} takes an options object.`);
    if (Object.keys(options).some((key) => !Object.hasOwn(fields, key))) throw new TypeError(`${name} received an unknown option.`);
    const args = {};
    for (const [key, type] of Object.entries(fields)) {
        const value = options[key];
        if (value === undefined && type.endsWith('?')) continue;
        if (type === 'params?') {
            if (!value || typeof value !== 'object' || Array.isArray(value)
                || !Object.values(value).every((v) => typeof v === 'string' || Number.isFinite(v))) {
                throw new TypeError(`${name} takes string or number parameters.`);
            }
        } else if (!valid(value, type.replace(/\?$/, ''))) {
            throw new TypeError(`${name} requires ${key}.`);
        }
        args[key] = value;
    }
    if (name === 'stripe.initialize' && !/^pk_(test|live)_/.test(args.publishableKey)) throw new TypeError('Stripe requires a publishable key.');
    if (name === 'adapty.configure' && (!args.apiKey.startsWith('public_live') || args.apiKey.length < 41)) {
        throw new TypeError('Adapty requires a public SDK key.');
    }
    if (name === 'revenuecat.configure' && args.apiKey.startsWith('sk_')) throw new TypeError('RevenueCat requires a public SDK key.');
    return args;
}

export function method(name, fields = {}) {
    return async (options = {}) => invoke(name, argumentsFor(name, fields, options));
}

// A subscription is one host call. Aborting it or replacing the page releases the native listener.
export function listener(name, fields) {
    return (...args) => {
        const options = fields ? argumentsFor(name, fields, args.shift()) : {};
        const [onChange, onError] = args;
        if (typeof onChange !== 'function' || (onError !== undefined && typeof onError !== 'function')) {
            throw new TypeError(`${name} expects a listener and an optional error handler.`);
        }
        const controller = new AbortController();
        const { signal } = controller;
        invoke(name, options, {
            signal,
            onMessage(value) { if (!signal.aborted) onChange(value); },
        }).catch((error) => {
            if (signal.aborted) return;
            controller.abort();
            if (onError) onError(error);
            else console.error(`${name} stopped`, error);
        });
        return () => controller.abort();
    };
}
