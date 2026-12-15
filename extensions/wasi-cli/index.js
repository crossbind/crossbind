import { component } from './component.js';

export default (options = {}) => ({ name: 'wasi-cli', contract: 13, root: import.meta.dirname, options, outputs: { 'wasi-cli': component() } });
