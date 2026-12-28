// Lambda's index.handler uses the same C++ and Rust bindings as the Node conformance leg.
import initNative from './crossbind-e2e-backend-nodejs-native.native.cjs';

const native = await initNative();

export class InputError extends TypeError {}

export async function handler(event) {
    const { message, value } = event ?? {};
    // doubleIt takes and returns a signed i32.
    if (typeof message !== 'string' || !Number.isInteger(value) || value < -(2 ** 30) || value >= 2 ** 30) {
        throw new InputError('Expected a message and an integer value whose double fits in i32.');
    }
    return { echo: native.ConfOps.echo(message), doubled: native.doubleIt(value) };
}
