// The old spelling lasts as long as the steps that still use it.
export const publicPlatform = name => ({ darwin: 'macos', win32: 'windows' }[name] ?? name);
export const buildPlatform = name => ({ macos: 'darwin', windows: 'win32' }[name] ?? name);
