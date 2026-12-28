export const UTILITY_PAGE = 'https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/';
const NO_TOOL = `crossbind: Meta's ovr-platform-util, which sends builds to the Meta Horizon Store, does not run here: download it from ${UTILITY_PAGE}, make it executable on macOS and Linux, and put it on the PATH or name it with crossbind config set OVR_PLATFORM_UTIL <path>.`;
// A row of the channels it lists: the name, the id, v and the versionCode, and the version. One without a build has no number.
const CHANNEL = /^ (.+?) *\| *\d+ *\| *v(\d+) *\| (.*)$/;

// Meta's own program. It takes the token on its command line alone: 211.0.0 reads no file its --config names.
export function platformUtil({ run, settings, appId, ageGroup }) {
    const tool = settings.OVR_PLATFORM_UTIL;
    const forApp = ['--app-id', appId, '--token', settings.META_HORIZON_STORE_TOKEN];
    return {
        assertRuns() {
            try {
                run([tool, 'version'], { isRead: true });
            } catch (error) {
                throw new Error(NO_TOOL, { cause: error });
            }
        },

        channels() {
            let listed;
            try {
                listed = run([tool, 'get-release-channel-data', ...forApp], { isRead: true });
            } catch (error) {
                throw new Error(`crossbind: Meta lists no release channels of the app ${appId} for this token: check appId in metaHorizonStore({ … }), and that the token's account is in the app's organization. crossbind config delete META_HORIZON_STORE_TOKEN removes the token, and an upload on a terminal asks for another.`, { cause: error });
            }
            return listed.split(/\r?\n/).map((line) => CHANNEL.exec(line)).filter(Boolean)
                .map(([, name, code, version]) => ({ name, code: Number(code), version: version.trim() }));
        },

        upload({ apk, channel, notes }) {
            run([tool, 'upload-quest-build', ...forApp, '--apk', apk, '--channel', channel, '--age-group', ageGroup, '--disable-progress-bar', ...(notes ? [`--notes=${notes}`] : [])]);
        },

        copy({ from, to }) {
            run([tool, 'set-release-channel-build', ...forApp, '--source-channel', from, '--destination-channel', to, '--age-group', ageGroup]);
        },
    };
}
