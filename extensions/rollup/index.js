import rollupPlugin from './src/pagePlugin.js';
import rollupTool from './src/pageTool.js';

export default function rollup() {
    return {
        name: 'rollup',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            claims: ({ key, args }) => key === 'options' && args === undefined,
            plugin: (api) => rollupPlugin(api),
            tool: rollupTool,
        },
    };
}
