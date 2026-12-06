import rollupPlugin from './src/plugin.js';
import rollupTool from './src/tool.js';

// crossbind() in Rollup's plugin list, and Rolldown's: each reads a plugin's options hook before any other. crossbind app
// runs Rolldown for a project with a Rolldown config, and Rollup for one with a Rollup config.
export default function rollup() {
    return {
        name: 'rollup',
        contract: 11,
        root: import.meta.dirname,
        integration: {
            claims: ({ key, args }) => key === 'options' && args === undefined,
            plugin: (api) => rollupPlugin(api),
            tool: rollupTool,
        },
    };
}
