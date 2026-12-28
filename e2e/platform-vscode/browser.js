exports.load = async ({ Uri, workspace }, { extensionUri }) => {
    const bytes = await workspace.fs.readFile(Uri.joinPath(extensionUri, 'add.wasm'));
    const { instance } = await WebAssembly.instantiate(bytes);
    return value => instance.exports.add(value, value);
};
