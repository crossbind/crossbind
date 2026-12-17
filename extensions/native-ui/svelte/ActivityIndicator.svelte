<script>
    import { useMarker } from './marker.js';
    let { label, animating, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'activity', label, animating, width, height, flex, nativeStyle, accessibility }}></span>
