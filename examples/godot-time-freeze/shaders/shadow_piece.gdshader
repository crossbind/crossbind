shader_type spatial;
render_mode unshaded, shadows_disabled, cull_disabled, fog_disabled;
#include "lab.gdshaderinc"
#include "shadow.gdshaderinc"
#include "shadow_store.gdshaderinc"
#include "pose.gdshaderinc"

void vertex() {
	inside = UV2.y;
	threat = pose_piece(UV2.x, VERTEX, NORMAL, TANGENT, BINORMAL);
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	ALBEDO = stored_height(key_height(place));
}
