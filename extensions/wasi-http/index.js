import { component } from '@crossbind/extension-wasi-cli/component';
import { stageWasiHttpLink } from './http.js';

const http = component({ ending: '.http', extra: (work) => stageWasiHttpLink(`${work}/crossbind-wasi-http`) });

export default (options = {}) => ({ name: 'wasi-http', contract: 13, root: import.meta.dirname, options, outputs: { 'wasi-http': http } });
