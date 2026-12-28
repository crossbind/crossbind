import { readFileSync } from 'node:fs';
import gte from 'semver/functions/gte.js';
import valid from 'semver/functions/valid.js';
import { cppEcho } from './src/native/echo.h';
import { rustDouble } from './src/native/number.rs';

const prefix = readFileSync(new URL('./data/prefix.txt', import.meta.url), 'utf8').trim();

export class InputError extends TypeError {}

export async function handler(event) {
    const { message, value } = event ?? {};
    const minimum = event?.minimumNode;
    if (minimum != null && (!valid(minimum) || !gte(process.version, minimum))) {
        throw new InputError('Unsupported Node.js version.');
    }
    if (typeof message !== 'string' || !Number.isInteger(value) || value < -(2 ** 30) || value >= 2 ** 30) {
        throw new InputError('Expected a message and an integer value whose double fits in i32.');
    }
    return { echo: cppEcho(prefix + message), doubled: rustDouble(value) };
}
