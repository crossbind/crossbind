import bindings from '../standalone-napi/crossbind.config.js';

export default { ...bindings, platforms: ['linuxmusl'], arch: 'arm64' };
