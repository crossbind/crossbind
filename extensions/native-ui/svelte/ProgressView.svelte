<script>
    import { useMarker } from './marker.js';
    let { label, value, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'progress', label, value, width, height, flex, nativeStyle, accessibility }}></span>
