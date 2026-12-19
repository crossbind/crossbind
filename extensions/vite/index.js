import vitePlugin from './src/pagePlugin.js';
import viteTool from './src/pageTool.js';

export default function vite() {
    return {
        name: 'vite',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            calls: ['apply'],
            claims: ({ key, args }) => key === 'apply' && typeof args?.[1]?.command === 'string',
            plugin: (api) => vitePlugin(api),
            tool: viteTool,
        },
    };
}
