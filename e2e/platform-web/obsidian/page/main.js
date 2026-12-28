const { Plugin, Notice } = require('obsidian');

module.exports = class FileCount extends Plugin {
    onload() {
        /** @type {((notes: number, canvases: number) => number) | null} */
        let add;
        try {
            const bytes = new Uint8Array([/* crossbind.wasm */]);
            const fn = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports.add;
            if (typeof fn !== 'function') throw new Error('Missing add export');
            add = (notes, canvases) => fn(notes, canvases);
        } catch {
            new Notice('Could not load the embedded Wasm module.');
            return;
        }
        this.register(() => { add = null; });
        this.addCommand({
            id: 'count-notes-and-canvases',
            name: 'Count notes and canvases',
            callback: () => {
                if (!add) return;
                let notes = 0;
                let canvases = 0;
                for (const file of this.app.vault.getFiles()) {
                    if (file.extension === 'md') notes++;
                    if (file.extension === 'canvas') canvases++;
                }
                new Notice('Notes and canvases: ' + add(notes, canvases));
            },
        });
    }
};
