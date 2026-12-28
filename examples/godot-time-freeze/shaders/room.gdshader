// The room itself: its light is baked, and the debris only takes light away from it.
shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"

uniform sampler2D albedo_map : source_color, filter_linear_mipmap_anisotropic, repeat_enable, hint_default_white;
uniform sampler2D normal_map : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D arm_map : filter_linear_mipmap, repeat_enable, hint_default_white;
uniform sampler2D light_map : filter_linear_mipmap, repeat_disable;
uniform vec3 tint : source_color = vec3(1.0);
uniform vec3 glow : source_color = vec3(0.0);
uniform float glow_strength = 0.0;
uniform float saturation = 1.0;
uniform float roughness_scale = 1.0;
uniform float metalness = 0.0;
uniform float relief = 1.0;

const float LIGHT_RANGE = 4.0; // art/room.py stores the light as sqrt(light / LIGHT_RANGE)
const float SHADE = 0.42; // what is left of the baked light in a piece's shadow

varying vec3 place;

void vertex() {
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 arm = texture(arm_map, UV).rgb;
	vec3 flat_normal = NORMAL;
	vec3 mapped = texture(normal_map, UV).xyz * 2.0 - 1.0;
	mapped.xy *= relief;
	vec3 normal = normalize(TANGENT * mapped.x + BINORMAL * mapped.y + NORMAL * max(mapped.z, 0.1));
	vec3 up = (VIEW_MATRIX * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
	vec3 stored = texture(light_map, UV2).rgb;
	// The lamps hang above: what the relief turns up gets more of the baked light.
	vec3 baked = stored * stored * LIGHT_RANGE * clamp(1.0 + 0.9 * dot(normal - flat_normal, up), 0.4, 1.7) * arm.r;
	ALBEDO = grayed(texture(albedo_map, UV).rgb, saturation) * tint * (1.0 - 0.6 * metalness);
	vec3 surface = normalize((INV_VIEW_MATRIX * vec4(flat_normal, 0.0)).xyz);
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	float roughness = clamp(arm.g * roughness_scale, 0.08, 1.0);
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(normal, 0.0)).xyz);
	EMISSION = ALBEDO * baked * mix(SHADE, 1.0, key_open(place, surface));
	EMISSION += room_reflection(place, view, world_normal, roughness, mix(vec3(0.04), ALBEDO, metalness)) * arm.r + glow * glow_strength;
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
