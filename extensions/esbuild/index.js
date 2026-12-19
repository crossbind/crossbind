import esbuildPlugin from './src/pagePlugin.js';

export default function esbuild() {
    return {
        name: 'esbuild',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            calls: ['setup'],
            claims: ({ key, args }) => key === 'setup' && typeof args?.[0]?.initialOptions === 'object' && typeof args[0].onLoad === 'function',
            plugin: (api) => esbuildPlugin(api),
        },
    };
}
