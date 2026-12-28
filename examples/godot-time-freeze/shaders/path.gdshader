// The dotted line of what comes next: red to the vase, blue past it, green on a target.
shader_type spatial;
render_mode unshaded, shadows_disabled, blend_add, depth_draw_never;

varying vec3 color;

void vertex() {
	int kind = int(COLOR.r + 0.5);
	color = kind == 2 ? vec3(0.15, 1.0, 0.4) : kind == 1 ? vec3(0.2, 0.55, 1.0) : vec3(1.0, 0.05, 0.28);
	color *= 0.65 + 0.35 * sin(TIME * 6.0 - float(INSTANCE_ID) * 0.7);
	VERTEX *= kind == 0 ? 0.8 : 1.0;
}

void fragment() {
	ALBEDO = color;
}
