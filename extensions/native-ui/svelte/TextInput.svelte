<script>
    import { useMarker } from './marker.js';
    let { label, value, placeholder, disabled, onChange, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'input', label, value, placeholder, disabled, onChange, width, height, flex, nativeStyle, accessibility }}></span>
