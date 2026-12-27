import { checkedGodotOptions, godotOverrides } from './godot/index.js';

export default function openxr(requested) {
    const options = checkedGodotOptions(requested);
    return {
        name: 'openxr', contract: 13, root: import.meta.dirname, options,
        gives: { 'godot:export': context => godotOverrides(context, options) },
    };
}
