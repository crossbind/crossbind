<script>
    import { useMarker } from './marker.js';
    let { src, label, radius, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'image', src, label, radius, width, height, flex, nativeStyle, accessibility }}></span>
