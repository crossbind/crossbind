// Fire and dust. Both follow only from the scene's time since the blast, so they hang in the air when it stops.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled, shadows_disabled, blend_premul_alpha, depth_draw_never, cull_disabled;
#include "lab.gdshaderinc"

uniform sampler2D noise : filter_linear_mipmap, repeat_enable;
uniform float since = -1.0;
uniform float strength = 1.0;

varying float age;
varying float heat;
varying vec2 swirl;

void vertex() {
	// INSTANCE_CUSTOM: the direction it leaves in, and 1 for fire or 0 for dust. COLOR.r: a random number.
	heat = INSTANCE_CUSTOM.w;
	float life = mix(5.5, 0.42, heat);
	age = since / life;
	float reach = (1.0 - exp(-since * mix(2.2, 9.0, heat))) * mix(2.1, 0.75, heat);
	float size = mix(0.5, 0.34, heat) * (0.7 + 0.6 * COLOR.r) * (0.35 + reach);
	vec3 at = MODEL_MATRIX[3].xyz + INSTANCE_CUSTOM.xyz * reach + vec3(0.0, 0.25 * since * (1.0 - heat), 0.0);
	swirl = vec2(COLOR.r, COLOR.r * 7.0) + vec2(0.05, -0.12) * since;
	if (since < 0.0 || age > 1.0) size = 0.0;
	// It faces the head, not the way the head looks, or it would roll with it.
	vec3 to_eye = normalize(CAMERA_POSITION_WORLD - at);
	vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), to_eye));
	VERTEX = at + (right * VERTEX.x + cross(to_eye, right) * VERTEX.y) * size;
	POSITION = PROJECTION_MATRIX * VIEW_MATRIX * vec4(VERTEX, 1.0);
	NORMAL = to_eye;
}

void fragment() {
	vec2 from = UV * 2.0 - 1.0;
	float cloud = texture(noise, UV * 0.6 + swirl).r;
	float body = smoothstep(1.0, 0.1, length(from) + (cloud - 0.5) * 0.9);
	float fade = heat > 0.5 ? 1.0 - age : (1.0 - age) * (1.0 - age);
	vec3 fire = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.72, 0.3), clamp(body * 1.6 - age, 0.0, 1.0)) * 5.0;
	float alpha = body * fade * mix(0.55, 0.75, heat) * strength;
	ALBEDO = vec3(0.0);
	EMISSION = mix(vec3(0.3, 0.27, 0.235), fire, heat) * alpha;
	ALPHA = alpha * mix(1.0, 0.35, heat);
}
