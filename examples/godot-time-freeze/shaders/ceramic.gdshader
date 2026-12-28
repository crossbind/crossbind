// The vase: cobalt bands under a glaze, bare clay where it broke.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"
#include "pose.gdshaderinc"

void vertex() {
	inside = UV2.y;
	threat = pose_piece(UV2.x, VERTEX, NORMAL, TANGENT, BINORMAL);
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

float band(float at, float from, float to) {
	float soft = fwidth(at) + 0.002;
	return smoothstep(from - soft, from + soft, at) - smoothstep(to - soft, to + soft, at);
}

void fragment() {
	// UV is around * 4 and height * 4.
	float height = UV.y / 4.0;
	float wave = 0.012 * sin(UV.x * TAU * 3.0);
	float blue = band(height, 0.018, 0.034) + band(height, 0.05, 0.055) + band(height + wave, 0.13, 0.15) + band(height - wave, 0.175, 0.195) + band(height, 0.262, 0.27) + band(height, 0.285, 0.335);
	float gold = band(height, 0.04, 0.045) + band(height, 0.275, 0.28) + band(height, 0.372, 0.4);
	vec3 glaze = mix(mix(vec3(0.78, 0.77, 0.72), vec3(0.012, 0.045, 0.24), clamp(blue, 0.0, 1.0)), vec3(0.75, 0.48, 0.14), clamp(gold, 0.0, 1.0));
	float is_inside = step(0.5, inside);
	ALBEDO = mix(glaze, vec3(0.62, 0.42, 0.3), is_inside);
	float roughness = mix(0.12, 0.85, is_inside);
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	EMISSION = ALBEDO * (room_ambient(place, world_normal) + key_light(place, world_normal, world_normal)) + room_reflection(place, view, world_normal, roughness, mix(vec3(0.05), vec3(0.75, 0.48, 0.14), clamp(gold, 0.0, 1.0) * (1.0 - is_inside)));
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
