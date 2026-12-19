import * as native from './renderer.js';

// The framework owns component identity and order. Its hidden DOM holds
// markers and text slots, never serialized callbacks or native properties.
export function createTree() {
    const nodes = new WeakMap();
    let sequence = 0;
    let session;
    let root;

    function read(parent, depth = 1) {
        if (depth > 16) throw new RangeError('native-ui: renderer tree too large');
        const result = [];
        for (const element of parent.childNodes) {
            // Template compilers insert anchors for fragments, loops and conditions.
            if (element.nodeType === 8 || (element.nodeType === 3 && !element.data.trim())) continue;
            const node = nodes.get(element);
            if (!node) throw new TypeError('native-ui: expected a native component inside NativeView');
            if (node.type === 'stack' || node.type === 'scroll') result.push({ ...node, children: read(element, depth + 1) });
            else if (node.type === 'text' && node.children === undefined) {
                if (element.childElementCount) throw new TypeError('native-ui: expected plain text inside Text');
                result.push({ ...node, children: element.textContent });
            } else result.push(node);
        }
        return result;
    }

    function connect(element, container, origin) {
        const controller = new AbortController();
        const { signal } = controller;
        let view;
        let dirty = false;
        let busy = false;
        const observer = new MutationObserver(schedule);
        observer.observe(container, { subtree: true, childList: true, characterData: true });

        // Coalesce commits while native mounting or drawing is still in flight.
        function schedule() {
            if (signal.aborted) return;
            dirty = true;
            if (busy) return;
            busy = true;
            queueMicrotask(flush);
        }

        async function flush() {
            try {
                while (dirty && !signal.aborted) {
                    dirty = false;
                    observer.takeRecords();
                    const tree = native.Stack({ ...root.layout, children: read(container) });
                    if (view) await view.render(tree);
                    else view = await native.renderer.mount(element, tree, { signal, origin });
                }
            } catch (error) {
                if (!signal.aborted) {
                    disconnect();
                    if (root.onError) root.onError(error);
                    else globalThis.reportError(error);
                }
            } finally {
                busy = false;
            }
        }

        function disconnect() {
            observer.disconnect();
            controller.abort();
            view?.dispose();
            if (session === schedule) session = undefined;
        }
        session = schedule;
        schedule();
        return disconnect;
    }

    return {
        connect,
        key: () => String(++sequence),
        configure(layout, onError) {
            root = { layout, onError };
            session?.();
        },
        register(element, node) {
            nodes.set(element, node);
            session?.();
            return () => {
                nodes.delete(element);
                session?.();
            };
        },
    };
}
