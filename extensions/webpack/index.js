import webpackPlugin from './src/pagePlugin.js';
import webpackTool from './src/pageTool.js';

export default function webpack() {
    return {
        name: 'webpack',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            calls: ['apply'],
            claims: ({ key, args }) => key === 'apply' && typeof args?.[0]?.hooks === 'object' && typeof args[0].options === 'object',
            plugin: (api) => webpackPlugin(api),
            tool: webpackTool,
        },
    };
}
