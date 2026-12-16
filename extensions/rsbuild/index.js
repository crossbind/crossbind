import rsbuildPlugin from './src/pagePlugin.js';
import rsbuildTool from './src/pageTool.js';

export default function rsbuild() {
    return {
        name: 'rsbuild',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            calls: ['apply', 'setup'],
            claims: ({ key, args }) => (key === 'apply' && typeof args?.[1]?.action === 'string')
                || (key === 'setup' && typeof args?.[0]?.modifyRsbuildConfig === 'function'),
            plugin: (api) => rsbuildPlugin(api),
            tool: rsbuildTool,
        },
    };
}
