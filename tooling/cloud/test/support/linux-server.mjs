// The compile server runs in the cloud's Linux container, with chmod, rm, sh and bubblewrap: Windows has none of them.
export const LINUX_SERVER = process.platform === 'win32' && 'the compile server runs in a Linux container';
