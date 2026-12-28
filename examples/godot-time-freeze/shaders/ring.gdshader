// The time left, around the wrist.
shader_type spatial;
render_mode unshaded, shadows_disabled;

uniform float energy = 1.0;

void fragment() {
	bool is_left = fract(UV.x) < energy;
	vec3 color = mix(vec3(1.0, 0.25, 0.05), vec3(0.1, 0.7, 1.0), smoothstep(0.1, 0.35, energy));
	ALBEDO = is_left ? color : vec3(0.02);
}
