// The lab's own light. Everything reflects one panorama of the room, bent to its walls, instead of Godot's sky.
uniform sampler2D panorama : filter_linear_mipmap, repeat_enable;

const vec3 ROOM_LOW = vec3(-4.0, 0.0, -9.0);
const vec3 ROOM_HIGH = vec3(4.0, 4.0, 3.0);
const vec3 TABLE_LAMP = vec3(-1.05, 0.95, -0.45);
const vec3 PANORAMA_AT = vec3(0.0, 1.6, -3.0);

vec3 room_light(vec3 place, vec3 direction, float blur) {
	vec3 at = clamp(place, ROOM_LOW + 0.02, ROOM_HIGH - 0.02);
	vec3 d = direction + vec3(1e-5);
	vec3 far = max((ROOM_LOW - at) / d, (ROOM_HIGH - at) / d);
	vec3 seen = normalize(at + d * min(min(far.x, far.y), far.z) - PANORAMA_AT);
	vec2 uv = vec2(atan(seen.x, -seen.z) / TAU + 0.5, acos(clamp(seen.y, -1.0, 1.0)) / PI);
	// The lamps are far brighter than the rest: a small mip would turn into a white spot.
	return min(textureLod(panorama, uv, blur * 7.0).rgb, vec3(6.0));
}

// The light a matte surface gets from all sides.
vec3 room_ambient(vec3 place, vec3 normal) {
	vec3 light = room_light(place, normal, 0.86) * 0.75 + room_light(place, vec3(0.0, 1.0, 0.0), 0.95) * 0.18 * (0.6 + 0.4 * normal.y);
	// Close to a lamp the picture is too coarse, and far too bright.
	// The lamp over the small copy on the table.
	light += vec3(0.9, 0.86, 0.8) * smoothstep(0.75, 0.3, distance(place, TABLE_LAMP));
	return light / (1.0 + light * 0.7);
}

vec3 room_reflection(vec3 place, vec3 view, vec3 normal, float roughness, vec3 f0) {
	float facing = clamp(dot(-view, normal), 0.0, 1.0);
	vec3 fresnel = f0 + (max(vec3(1.0 - roughness), f0) - f0) * pow(1.0 - facing, 5.0);
	return room_light(place, reflect(view, normal), roughness) * fresnel * (1.0 - roughness * 0.45);
}

vec3 turned(vec4 q, vec3 v) {
	vec3 t = 2.0 * cross(q.xyz, v);
	return v + q.w * t + cross(q.xyz, t);
}

vec3 grayed(vec3 color, float saturation) {
	return mix(vec3(max(color.r, max(color.g, color.b))), color, saturation);
}
