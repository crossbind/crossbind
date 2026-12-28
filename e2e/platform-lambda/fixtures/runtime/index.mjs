import { handler as run } from './application.mjs';
export { InputError } from './application.mjs';

export async function handler(event) {
    const packageName = process.env.FUNCTION_PROBE_PACKAGE ?? 'my-lib';
    const { default: prefix } = await import(packageName);
    const result = await run(event);
    return { ...result, echo: prefix('info') + result.echo };
}
