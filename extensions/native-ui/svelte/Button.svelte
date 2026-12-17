<script>
    import { useMarker } from './marker.js';
    let { label, disabled, onPress, onLongPress, onSwipe, dragId, onDrop, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'button', label, disabled, onPress, onLongPress, onSwipe, dragId, onDrop, width, height, flex, nativeStyle, accessibility }}></span>
