export async function initialize({ publishableKey, loadOptions } = {}) {
    if (typeof publishableKey !== 'string' || !/^pk_(live|test)_.+/.test(publishableKey)) {
        throw new TypeError('Clerk requires a publishable key.');
    }
    const { Clerk } = await import('@clerk/clerk-js');
    const clerk = new Clerk(publishableKey);
    await clerk.load(loadOptions);
    return clerk;
}
