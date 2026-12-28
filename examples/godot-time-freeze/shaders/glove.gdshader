// The player's glove. The left one's light is the time it has left.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled, shadows_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"

uniform vec3 light_color : source_color = vec3(0.2, 0.75, 1.0);
varying vec3 place;
varying float is_joint;

void vertex() {
	is_joint = COLOR.r;
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	ALBEDO = mix(vec3(0.2, 0.21, 0.23), vec3(0.03), is_joint);
	float edge = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 3.0);
	EMISSION = ALBEDO * (room_ambient(place, world_normal) + key_light(place, world_normal, world_normal)) + room_reflection(place, view, world_normal, mix(0.45, 0.2, is_joint), vec3(0.05)) + light_color * (edge * 0.1 + is_joint * COLOR.g);
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
