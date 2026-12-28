// Where the physics core put a piece: two texels for each, 128 pieces a row.
uniform sampler2D poses : filter_nearest, repeat_disable;
uniform int first_piece = 0;

varying float threat;
varying float inside;
varying vec3 place;

// Returns how much of a threat it is.
float pose_piece(float number, inout vec3 vertex, inout vec3 normal, inout vec3 tangent, inout vec3 binormal) {
	int i = first_piece + int(number + 0.5);
	ivec2 at = ivec2((i % 128) * 2, i / 128);
	vec4 moved = texelFetch(poses, at, 0);
	vec4 q = texelFetch(poses, at + ivec2(1, 0), 0);
	// art/fracture.py projects the texture along the normal's largest axis, with v up.
	vec3 a = abs(normal);
	tangent = a.x > a.y && a.x > a.z ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
	binormal = a.x > a.y && a.x > a.z ? vec3(0.0, -1.0, 0.0) : a.y > a.z ? vec3(0.0, 0.0, -1.0) : vec3(0.0, -1.0, 0.0);
	// No cracks in what is whole.
	if (moved.w < 0.0 && inside > 0.5) vertex = vec3(0.0);
	vertex = turned(q, vertex) + moved.xyz;
	normal = turned(q, normal);
	tangent = turned(q, tangent);
	binormal = turned(q, binormal);
	return max(moved.w, 0.0);
}
