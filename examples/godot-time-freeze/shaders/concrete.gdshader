shader_type spatial;
render_mode ambient_light_disabled, specular_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"
#include "pose.gdshaderinc"

uniform sampler2D outer_albedo : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D outer_normal : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D inner_albedo : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D inner_normal : hint_normal, filter_linear_mipmap, repeat_enable;
uniform float brightness = 0.82;

const vec3 WARNING = vec3(1.0, 0.03, 0.2);

void vertex() {
	inside = UV2.y;
	threat = pose_piece(UV2.x, VERTEX, NORMAL, TANGENT, BINORMAL);
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 surface = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	vec2 outer_uv = UV / 3.0;
	vec2 inner_uv = UV * 1.7;
	float is_inside = step(0.5, inside);
	vec3 outer = grayed(texture(outer_albedo, outer_uv).rgb, 0.3);
	vec3 inner = grayed(texture(inner_albedo, inner_uv).rgb, 0.6) * 0.92;
	vec3 mapped = mix(texture(outer_normal, outer_uv).xyz, texture(inner_normal, inner_uv).xyz, is_inside) * 2.0 - 1.0;
		NORMAL = normalize(TANGENT * mapped.x + BINORMAL * mapped.y + NORMAL * max(mapped.z, 0.1));
	ALBEDO = mix(outer, inner, is_inside) * brightness;
	vec3 view = (INV_VIEW_MATRIX * vec4(-VIEW, 0.0)).xyz;
	vec3 world_normal = normalize((INV_VIEW_MATRIX * vec4(NORMAL, 0.0)).xyz);
	float edge = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), 2.0);
	EMISSION = ALBEDO * (room_ambient(place, world_normal) + key_light(place, surface, world_normal)) + room_reflection(place, view, world_normal, 0.8, vec3(0.04));
	EMISSION = mix(EMISSION, EMISSION * 0.5 + WARNING * (0.75 + 1.8 * edge) * (0.8 + 0.2 * sin(TIME * 5.0)), threat);
}

void light() {
	DIFFUSE_LIGHT += LIGHT_COLOR * ATTENUATION * max(dot(NORMAL, LIGHT), 0.0) / PI;
}
