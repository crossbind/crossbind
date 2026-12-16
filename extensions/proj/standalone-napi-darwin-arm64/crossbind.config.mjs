import bindings from '../standalone-napi/crossbind.config.js';

export default { ...bindings, platforms: ['macos'], arch: 'arm64' };
