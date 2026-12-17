<script>
    import { useMarker } from './marker.js';
    let { label, value, disabled, onChange, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'switch', label, value, disabled, onChange, width, height, flex, nativeStyle, accessibility }}></span>
