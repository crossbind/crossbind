shader_type spatial;
render_mode unshaded, shadows_disabled, cull_disabled, fog_disabled;
#include "shadow.gdshaderinc"
#include "shadow_store.gdshaderinc"

varying vec3 place;

void vertex() {
	place = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	ALBEDO = stored_height(key_height(place));
}
