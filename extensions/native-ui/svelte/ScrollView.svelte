<script>
    import { useMarker } from './marker.js';
    let { height, spacing, padding, children, width, flex, alignItems, justifyContent, nativeStyle } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'scroll', height, spacing, padding, width, flex, alignItems, justifyContent, nativeStyle }}>{@render children?.()}</span>
