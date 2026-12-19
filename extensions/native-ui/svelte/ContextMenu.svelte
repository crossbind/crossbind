<script>
    import { useMarker } from './marker.js';
    let { label, items, disabled, onSelect, onPress, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'contextMenu', label, items, disabled, onSelect, onPress, width, height, flex, nativeStyle, accessibility }}></span>
