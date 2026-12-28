shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"

uniform vec3 tint : source_color = vec3(0.5);
uniform float roughness = 0.5;
uniform float metalness = 0.0;
uniform vec3 glow : source_color = vec3(0.0);
uniform float glow_strength = 0.0;

varying vec3 place;

void vertex() {
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	ALBEDO = tint * (1.0 - metalness);
	vec3 key = key_light(place, world_normal, world_normal);
	float shine = pow(max(dot(world_normal, normalize(KEY - view)), 0.0), mix(180.0, 8.0, roughness)) * mix(0.9, 0.05, roughness);
	EMISSION = ALBEDO * (room_ambient(place, world_normal) + key) + key * shine * mix(vec3(0.3), tint, metalness) + room_reflection(place, view, world_normal, roughness, mix(vec3(0.04), tint, metalness)) + glow * glow_strength;
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
