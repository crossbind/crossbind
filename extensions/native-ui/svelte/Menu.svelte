<script>
    import { useMarker } from './marker.js';
    let { label, items, disabled, onSelect, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'menu', label, items, disabled, onSelect, width, height, flex, nativeStyle, accessibility }}></span>
