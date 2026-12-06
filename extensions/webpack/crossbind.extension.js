import webpackPlugin from './src/plugin.js';
import webpackTool from './src/tool.js';

// crossbind() in webpack's plugin list, and Rspack's: each calls a plugin's apply(compiler) first. crossbind app runs
// Rspack's CLI for a project with an Rspack config, and webpack's for one with a webpack config.
export default function webpack() {
    return {
        name: 'webpack',
        contract: 11,
        root: import.meta.dirname,
        integration: {
            calls: ['apply'],
            claims: ({ key, args }) => key === 'apply' && typeof args?.[0]?.hooks === 'object' && typeof args[0].options === 'object',
            plugin: (api) => webpackPlugin(api),
            tool: webpackTool,
        },
    };
}
