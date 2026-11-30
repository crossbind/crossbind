// The variables that would put an image of this machine's Docker into the cloud in place of one crossbind pins: a
// platform image (CROSSBIND_IMAGE_<ROLE>) or a tool image (CROSSBIND_TOOL_<NAME>).
export const imageOverrides = (env) => Object.keys(env).filter((name) => name.startsWith('CROSSBIND_IMAGE_') || name.startsWith('CROSSBIND_TOOL_'));
