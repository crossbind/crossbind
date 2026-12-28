// The wall's steel, bent by the blast. It hides in the concrete until then.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"

uniform float bend = 0.0;
varying vec3 place;

void vertex() {
	float near = exp(-dot(VERTEX.xy - vec2(0.0, 1.35), VERTEX.xy - vec2(0.0, 1.35)) * 0.55);
	VERTEX += bend * near * vec3(0.12 * sin(VERTEX.y * 7.0 + VERTEX.x * 3.0), 0.05 * sin(VERTEX.x * 9.0), 0.62 + 0.16 * sin(VERTEX.x * 5.0) * cos(VERTEX.y * 6.0));
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	ALBEDO = vec3(0.13, 0.062, 0.035);
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	EMISSION = ALBEDO * (room_ambient(place, world_normal) + key_light(place, world_normal, world_normal));
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
