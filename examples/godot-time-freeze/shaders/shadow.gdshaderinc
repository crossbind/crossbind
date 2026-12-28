// The key light and its shadow. One picture from the light holds how close to it the nearest thing is. Godot's own
// shadowed light would draw everything a second time.
uniform sampler2D shadow_map : filter_nearest, repeat_disable;
uniform float shadow_share = 1.0;

// scripts/shadows.gd puts its camera by the same numbers.
const vec3 KEY = vec3(-0.35629, 0.81438, 0.45809);
const vec3 KEY_RIGHT = vec3(0.78935, 0.0, 0.61394);
const vec3 KEY_UP = vec3(0.49998, 0.58033, -0.64283);
const vec3 KEY_CENTER = vec3(0.0, 1.5, -4.0);
const float KEY_SIZE = 12.4;
const float KEY_RANGE = 12.0;
const vec3 KEY_COLOR = vec3(0.52, 0.49, 0.45);
const float SHADOW_BIAS = 0.035;

float key_height(vec3 place) {
	return dot(place - KEY_CENTER, KEY) / KEY_RANGE + 0.5;
}

float is_open(ivec2 at, float height) {
	vec2 stored = texelFetch(shadow_map, at, 0).rg;
	return step((stored.r * 255.0 + stored.g) / 256.0, height);
}

// 1 in the light, 0 in the shadow.
float key_open(vec3 place, vec3 normal) {
	if (shadow_share < 0.5) return 1.0;
	vec3 from = place + normal * 0.012 - KEY_CENTER;
	vec2 uv = vec2(dot(from, KEY_RIGHT), -dot(from, KEY_UP)) / KEY_SIZE + 0.5;
	if (any(lessThan(uv, vec2(0.002))) || any(greaterThan(uv, vec2(0.998)))) return 1.0;
	float height = dot(from, KEY) / KEY_RANGE + 0.5 + SHADOW_BIAS / KEY_RANGE;
	vec2 texel = uv * vec2(textureSize(shadow_map, 0)) - 0.5;
	ivec2 at = ivec2(floor(texel));
	vec2 part = fract(texel);
	float near = mix(is_open(at, height), is_open(at + ivec2(1, 0), height), part.x);
	float far = mix(is_open(at + ivec2(0, 1), height), is_open(at + ivec2(1, 1), height), part.x);
	return mix(near, far, part.y);
}

vec3 key_light(vec3 place, vec3 surface, vec3 normal) {
	return KEY_COLOR * max(dot(normal, KEY), 0.0) * (dot(surface, KEY) > 0.0 ? key_open(place, surface) : 0.0);
}
