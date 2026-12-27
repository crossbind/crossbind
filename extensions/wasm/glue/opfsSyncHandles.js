// A worker reads and writes a file of OPFS through its sync handle. Emscripten without threads takes the page's handle
// there too, which copies the whole file for each write.
const OPEN = /new FileSystemAsyncAccessHandle\((\w+)\)/g;
// A debug loader without OPFS names it as well, in its list of what was left out.
const HANDLE = /class FileSystemAsyncAccessHandle\b/;

export function openSyncHandles(glue) {
    const text = glue.replace(OPEN, (opened, handle) => `(${handle}.createSyncAccessHandle?.()??${opened})`);
    return { text, missed: text === glue && HANDLE.test(glue) };
}
