// Both extension hosts load this module via --extensionTestsPath. Only the VS Code API is shared.
const vscode = require('vscode');

exports.run = async () => {
    const extension = vscode.extensions.getExtension('crossbind.crossbind-double');
    if (!extension || extension.packageJSON.version !== '0.0.1') throw new Error('Missing Crossbind Double VSIX');
    if (extension.isActive) throw new Error('Extension activated before the first command');
    const web = Boolean(extension.packageJSON.browser);
    if (web !== (typeof process === 'undefined')) throw new Error('Wrong extension host');
    const folder = vscode.workspace.workspaceFolders?.[0];
    if (!folder || !folder.name.startsWith('crossbind-probe-')) throw new Error('Expected an isolated test workspace');
    const run = file => vscode.commands.executeCommand('crossbind.double', vscode.Uri.joinPath(folder.uri, file));
    if (await run('input.txt') !== 42 || !extension.isActive) throw new Error('The command did not activate the extension');
    for (const file of ['fraction.txt', 'overflow.txt']) {
        try {
            await run(file);
        } catch (error) {
            if (/i32/.test(error.message)) continue;
            throw error;
        }
        throw new Error('Invalid input was accepted from ' + file);
    }
    await extension.activate();
    if (await run('negative.txt') !== -84 || await run('input.txt') !== 42) throw new Error('Cannot reuse the command');
    const report = { version: vscode.version, host: web ? 'web' : 'desktop', folder: folder.name };
    await vscode.workspace.fs.writeFile(vscode.Uri.joinPath(folder.uri, 'passed.json'), new TextEncoder().encode(JSON.stringify(report)));
};
