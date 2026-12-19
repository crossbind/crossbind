import { getContext } from 'svelte';

export const context = Symbol('native-ui');

export function useMarker() {
    const tree = getContext(context);
    if (!tree) throw new TypeError('native-ui: missing NativeView');
    const key = tree.key();
    return (element, props) => {
        let unregister;
        function update(node) {
            unregister = tree.register(element, { ...node, key });
        }
        update(props);
        return { update, destroy: () => unregister() };
    };
}
