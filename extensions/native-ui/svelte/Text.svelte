<script>
    import { useMarker } from './marker.js';
    let { weight, children, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'text', weight, width, height, flex, nativeStyle, accessibility }}>{@render children?.()}</span>
