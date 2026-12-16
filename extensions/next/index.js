import nextTool from './src/pageTool.js';
import wrap from './src/pagePlugin.js';

export default function next() {
    return {
        name: 'next',
        contract: 13,
        root: import.meta.dirname,
        integration: {
            wraps: (config) => Boolean(process.env.NEXT_RUNTIME) && (typeof config === 'function' || (typeof config === 'object' && config !== null)),
            wrap: (api, config) => wrap(api, config),
            tool: nextTool,
        },
    };
}
