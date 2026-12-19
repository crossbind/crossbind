<script>
    import { useMarker } from './marker.js';
    let { label, value, min, max, step, disabled, onChange, width, height, flex, nativeStyle, accessibility } = $props();
    const marker = useMarker();
</script>

<span use:marker={{ type: 'stepper', label, value, min, max, step, disabled, onChange, width, height, flex, nativeStyle, accessibility }}></span>
