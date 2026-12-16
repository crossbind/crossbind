// Apple tools behind the shims installed by Command Line Tools.
export const DARWIN_TOOLS_BIN = '/usr/bin';
export const DARWIN_CC = `${DARWIN_TOOLS_BIN}/clang`;
export const DARWIN_CXX = `${DARWIN_TOOLS_BIN}/clang++`;
// Homebrew and MacPorts packages exist on the build machine only: an archive compiled against one fails
// to link, or to load, anywhere else.
export const DARWIN_HOST_PACKAGE_PREFIXES = ['/opt/homebrew', '/usr/local', '/opt/local'];
