import { component } from '@crossbind/extension-wasi-cli/component';
import { stageWasiHttpLink, wasiHttpFiles } from './http.js';

const http = component({ ending: '.http', extra: (work) => stageWasiHttpLink(`${work}/crossbind-wasi-http`) });

http.compileFlags = ({ root }) => ['-I' + root + '/http/include'];
http.inputs = wasiHttpFiles;

export default (options = {}) => ({ name: 'wasi-http', contract: 13, root: import.meta.dirname, options, outputs: { 'wasi-http': http } });
