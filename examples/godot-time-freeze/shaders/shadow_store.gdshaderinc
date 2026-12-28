// What the light's camera stores: the height in two bytes, undone what the screen would do to a color.
vec3 stored_height(float height) {
	float scaled = clamp(height, 0.0, 0.999) * 256.0;
	vec3 value = vec3(floor(scaled) / 255.0, fract(scaled), 0.0);
	return mix(value / 12.92, pow((value + 0.055) / 1.055, vec3(2.4)), step(0.04045, value));
}
