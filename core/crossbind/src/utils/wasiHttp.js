import * as http from '@crossbind/extension-wasi-http/http';

export const { wasiHttpFiles, wasiHttpHeader } = http;
export const stageWasiHttpInclude = (_, dir) => http.stageWasiHttpInclude(dir);
export const stageWasiHttpLink = (_, dir) => http.stageWasiHttpLink(dir);
