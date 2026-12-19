// A pod's own script cannot reach the app it builds into, so the app's target copies the module's data, which the
// pod's phase put in ios/.crossbind/ios, into the app, where the module reads it. React Native's and Expo's
// autolinking add the phase at pod install and hand CocoaPods its position, empty when unnamed, which CocoaPods refuses.
export default {
    dependency: {
        platforms: {
            ios: {
                scriptPhases: [{
                    name: 'crossbind data',
                    script: `set -e
from="\${PODS_ROOT}/../.crossbind/ios/\${PLATFORM_NAME}.data"
to="\${TARGET_BUILD_DIR}/\${UNLOCALIZED_RESOURCES_FOLDER_PATH}/crossbind"
rm -rf "\${to}"
if [ -d "\${from}" ]; then cp -R "\${from}" "\${to}"; fi`,
                    execution_position: 'after_compile',
                    always_out_of_date: '1',
                }],
            },
        },
    },
};
