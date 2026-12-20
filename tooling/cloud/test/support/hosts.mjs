// Production's two hosts as a browser and a device meet them (worker/hosts.js): the pages, what their forms and scripts
// post to and the providers' callbacks on the Cloud host, with the sessions' cookies, and the rest on the API host.
export const API = 'https://api.crossbind.dev';
export const CLOUD = 'https://cloud.crossbind.dev';

const PAGES = /^\/(?:login|device|connect|account|account\.(?:css|js)|app\/sign-in|handoff|dashboard|playground\/(?:callback|session|logout))(?:[/?]|$)/;
export const hostOf = (path) => (PAGES.test(path) ? CLOUD : API);
