// The table the small copy of the level stands on: dark glass with the room's floor plan, a line for each meter.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"

uniform float model_scale = 0.11;
varying vec3 place;
varying vec2 plan;

void vertex() {
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	plan = VERTEX.xz / model_scale;
}

void fragment() {
	vec2 width = fwidth(plan) * 0.8 + 0.012;
	vec2 near = abs(fract(plan) - 0.5);
	float line = max(smoothstep(0.5 - width.x, 0.5, near.x), smoothstep(0.5 - width.y, 0.5, near.y));
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	ALBEDO = vec3(0.0);
	EMISSION = vec3(0.004, 0.012, 0.018) + vec3(0.03, 0.22, 0.32) * line + room_reflection(place, view, vec3(0.0, 1.0, 0.0), 0.12, vec3(0.03));
}
