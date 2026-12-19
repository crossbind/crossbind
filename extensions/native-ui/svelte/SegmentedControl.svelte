<script>
    import { useMarker } from './marker.js';
    let { label, value, items, disabled, onChange, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'segments', label, value, items, disabled, onChange, width, height, flex, nativeStyle, accessibility }}></span>
