<script>
    import { useMarker } from './marker.js';
    let { direction, spacing, padding, children, width, height, flex, alignItems, justifyContent, nativeStyle } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'stack', direction, spacing, padding, width, height, flex, alignItems, justifyContent, nativeStyle }}>{@render children?.()}</span>
