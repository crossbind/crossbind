import vitePlugin from './src/plugin.js';
import viteTool from './src/tool.js';

// crossbind() in Vite's plugin list: Vite calls a plugin's apply(config, env) first, env.command 'serve' or 'build'.
// crossbind app runs Vite for a project with a Vite config.
export default function vite() {
    return {
        name: 'vite',
        contract: 11,
        root: import.meta.dirname,
        integration: {
            calls: ['apply'],
            claims: ({ key, args }) => key === 'apply' && typeof args?.[1]?.command === 'string',
            plugin: (api) => vitePlugin(api),
            tool: viteTool,
        },
    };
}
