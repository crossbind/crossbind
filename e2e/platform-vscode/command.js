const vscode = require('vscode');

exports.activate = async (context) => {
    const double = await exports.load(vscode, context);
    context.subscriptions.push(vscode.commands.registerCommand('crossbind.double', async (uri = vscode.window.activeTextEditor?.document.uri) => {
        if (!uri) throw new Error('Open a file containing one integer.');
        const text = new TextDecoder().decode(await vscode.workspace.fs.readFile(uri)).trim();
        const value = Number(text);
        if (!/^-?\d+$/.test(text) || value < -(2 ** 30) || value >= 2 ** 30) {
            throw new Error('Expected one integer whose double fits in i32.');
        }
        const result = double(value);
        vscode.window.showInformationMessage(`Double of ${value} = ${result}`);
        return result;
    }));
};
