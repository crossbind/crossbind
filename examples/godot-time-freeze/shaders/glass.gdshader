shader_type spatial;
render_mode ambient_light_disabled, specular_disabled, blend_premul_alpha, depth_draw_never, cull_disabled, shadows_disabled;
#include "lab.gdshaderinc"
#include "pose.gdshaderinc"

uniform float faces = 1.0; // 0 leaves only the cut edges, which cost next to nothing

const vec3 WARNING = vec3(1.0, 0.03, 0.2);

void vertex() {
	inside = UV2.y;
	threat = pose_piece(UV2.x, VERTEX, NORMAL, TANGENT, BINORMAL);
	if (inside < 0.5 && faces < 0.5) VERTEX = vec3(0.0, -50.0, 0.0);
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	world_normal *= dot(world_normal, view) > 0.0 ? -1.0 : 1.0;
	float edge = pow(1.0 - clamp(dot(-view, world_normal), 0.0, 1.0), 3.0);
	// Cut edges gather the light, as in thick float glass.
	vec3 body = vec3(0.12, 0.34, 0.3) * room_ambient(place, world_normal);
	float solid = mix(0.07 + 0.25 * edge, 0.55, inside);
	ALBEDO = vec3(0.0);
	EMISSION = body * solid * mix(1.0, 2.2, inside) + room_reflection(place, view, world_normal, 0.02, vec3(0.05)) + WARNING * threat * 0.9;
	ALPHA = clamp(solid + threat * 0.5, 0.0, 1.0);
}
