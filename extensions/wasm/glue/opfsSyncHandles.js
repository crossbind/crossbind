// A worker reads and writes a file of OPFS through its sync handle. Emscripten without threads takes the page's handle
// there too, which copies the whole file for each write.
const OPEN = /new FileSystemAsyncAccessHandle\((\w+)\)/g;

export function openSyncHandles(glue) {
    const text = glue.replace(OPEN, (opened, handle) => `(${handle}.createSyncAccessHandle?.()??${opened})`);
    return { text, missed: text === glue && glue.includes('FileSystemAsyncAccessHandle') };
}
