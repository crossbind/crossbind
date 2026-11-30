// Whether a build of the app has Projects: CROSSBIND_APP_PROJECTS unset or empty is a build with them, off one without,
// the same version of the app with Learn, the Playground and Settings. Any other value stops the build, so that no
// value meant as off makes a build with Projects. The config, the page's build and the app's run read it here alone.
export function projectsOf(value = '') {
    if (value === '') return true;
    if (value === 'off') return false;
    throw new Error(`crossbind app: CROSSBIND_APP_PROJECTS is off for a build without Projects, or unset for one with them, not ${JSON.stringify(value)}.`);
}

export const HAS_PROJECTS = projectsOf(process.env.CROSSBIND_APP_PROJECTS);
