// Thousands of chips in one draw: each instance reads its place and its spin.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled, shadows_disabled;
#include "lab.gdshaderinc"

uniform sampler2D chips : filter_nearest, repeat_disable;
varying vec3 color;

float dice(int i, float salt) {
	return fract(sin(float(i) * 12.9898 + salt * 78.233) * 43758.5453);
}

void vertex() {
	vec4 chip = texelFetch(chips, ivec2(INSTANCE_ID % 128, INSTANCE_ID / 128), 0);
	float size = chip.w < 0.0 ? 0.0 : mix(0.0035, 0.017, pow(dice(INSTANCE_ID, 1.0), 3.0));
	vec3 axis = normalize(vec3(dice(INSTANCE_ID, 2.0), dice(INSTANCE_ID, 3.0), dice(INSTANCE_ID, 4.0)) - 0.5);
	vec4 q = vec4(axis * sin(chip.w * 0.5), cos(chip.w * 0.5));
	VERTEX = turned(q, VERTEX * size * vec3(1.0, 0.6 + 0.4 * dice(INSTANCE_ID, 5.0), 1.0)) + chip.xyz + vec3(0.0, size * 0.5, 0.0);
	NORMAL = turned(q, NORMAL);
	color = mix(vec3(0.2, 0.19, 0.175), vec3(0.42, 0.4, 0.37), dice(INSTANCE_ID, 6.0));
	// Small enough to light once for each corner.
	color *= 1.5 * room_ambient(chip.xyz, NORMAL) + 0.6 * max(dot(NORMAL, normalize(vec3(-0.35, 0.8, 0.45))), 0.0);
}

void fragment() {
	ALBEDO = vec3(0.0);
	EMISSION = color;
}
