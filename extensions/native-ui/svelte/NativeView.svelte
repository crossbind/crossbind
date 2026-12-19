<script>
    import { getContext, setContext } from 'svelte';
    import { createTree } from '../marker-tree.js';
    import { context } from './marker.js';

    let { children, class: className, style, origin, onError, direction, spacing, padding, alignItems, justifyContent, animationDuration, animationCurve, nativeStyle } = $props();
    if (getContext(context)) throw new TypeError('native-ui: nest a Stack inside NativeView');
    const tree = createTree();
    setContext(context, tree);
    let anchor, container;

    $effect(() => tree.configure({ direction, spacing, padding, alignItems, justifyContent, animationDuration, animationCurve, nativeStyle }, onError));
    $effect(() => tree.connect(anchor, container, origin));
</script>

<div bind:this={anchor} class={className} {style}>
    <span bind:this={container} hidden aria-hidden="true">{@render children?.()}</span>
</div>
