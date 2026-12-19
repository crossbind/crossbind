<script>
    import { useMarker } from './marker.js';
    let { label, value, placeholder, disabled, onChange, onSubmit, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'search', label, value, placeholder, disabled, onChange, onSubmit, width, height, flex, nativeStyle, accessibility }}></span>
