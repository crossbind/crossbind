// A React Native app: its facts are what its own Xcode and Gradle projects say, and its files what they make. It has no
// crossbind app beside it, and knows no store.
import fs from 'node:fs';
import path from 'node:path';
import { androidSigner, askForKey, releaseKey } from '@crossbind/extension-android-key/signing';

const GRADLE = 'android/app/build.gradle';
// The Xcode project's workspace, whose scheme is the app's name in React Native's template.
function xcodeOf({ root }) {
    const file = fs.readdirSync(`${root}/ios`).find((name) => name.endsWith('.xcworkspace'));
    if (!file) throw new Error('react-native: ios has no workspace: run pod install in it.');
    return { workspace: `${root}/ios/${file}`, name: path.basename(file, '.xcworkspace') };
}

function iosFacts({ project, settings, run }) {
    const { workspace, name } = xcodeOf(project);
    const targets = JSON.parse(run(['xcodebuild', '-workspace', workspace, '-scheme', name, '-configuration', 'Release', '-sdk', 'iphoneos', '-showBuildSettings', '-json'], { isRead: true }));
    const { buildSettings: set } = targets.find(item => item.buildSettings.PRODUCT_TYPE === 'com.apple.product-type.application') ?? targets[0];
    const file = set.INFOPLIST_FILE && path.resolve(set.SRCROOT || path.join(project.root, 'ios'), set.INFOPLIST_FILE);
    const plist = file ? JSON.parse(run(['plutil', '-convert', 'json', '-o', '-', file], { isRead: true })) : {};
    const folder = `${project.root}/ios/${name}/Images.xcassets/${set.ASSETCATALOG_COMPILER_APPICON_NAME}.appiconset`;
    const { images = [] } = fs.existsSync(folder) ? JSON.parse(fs.readFileSync(`${folder}/Contents.json`, 'utf8')) : {};
    const icon = images.map(({ filename }) => filename).find(Boolean);
    return {
        id: set.PRODUCT_BUNDLE_IDENTIFIER, name: plist.CFBundleDisplayName ?? set.PRODUCT_NAME, version: set.MARKETING_VERSION,
        number: set.CURRENT_PROJECT_VERSION ? Number(set.CURRENT_PROJECT_VERSION) : undefined,
        team: set.DEVELOPMENT_TEAM || settings.XCODE_DEVELOPMENT_TEAM, icon: icon && `${folder}/${icon}`, encryption: plist.ITSAppUsesNonExemptEncryption, minimumSystem: set.IPHONEOS_DEPLOYMENT_TARGET,
    };
}
function androidFacts({ project, settings }) {
    const gradle = fs.readFileSync(`${project.root}/${GRADLE}`, 'utf8');
    const value = (key) => new RegExp(`^\\s*${key}\\s*=?\\s*["']?([^"'\\s]+)`, 'm').exec(gradle)?.[1];
    const strings = `${project.root}/android/app/src/main/res/values/strings.xml`;
    const release = /buildTypes\s*\{[\s\S]*?\brelease\s*\{([\s\S]*?)\}/.exec(gradle)?.[1] ?? '';
    return {
        id: value('applicationId'), version: value('versionName'), number: value('versionCode') ? Number(value('versionCode')) : undefined,
        name: fs.existsSync(strings) ? /name="app_name">([^<]+)</.exec(fs.readFileSync(strings, 'utf8'))?.[1] : undefined,
        // Older templates sometimes signed releases with the debug key, which no store takes.
        isSigned: Boolean(releaseKey(settings)?.isOpen) || /signingConfig\s+signingConfigs\.(?!debug)/.test(release),
    };
}

// What Gradle makes of each form, and where it leaves it.
const GRADLE_FILES = {
    aab: { task: 'bundleRelease', file: 'bundle/release/app-release.aab' },
    apk: { task: 'assembleRelease', file: 'apk/release/app-release.apk' },
};

export default {
    runsOn: ({ platform, arch }) => platform === 'android' || (platform === 'ios' && arch !== 'simulator'),
    // Xcode and Gradle of this machine.
    image: () => null,
    forms: { ios: ['xcarchive'], android: ['aab', 'apk', 'symbols'] },
    assemble({ platform, forms, number, project, settings, work, run, log }) {
        if (platform === 'ios') {
            const { workspace, name } = xcodeOf(project);
            log('react-native: archiving the app, which takes a few minutes.');
            run(['xcodebuild', 'archive', '-workspace', workspace, '-scheme', name, '-configuration', 'Release', '-destination', 'generic/platform=iOS', '-archivePath', `${work}/${name}.xcarchive`, 'CODE_SIGNING_ALLOWED=NO',
                ...(number == null ? [] : [`CURRENT_PROJECT_VERSION=${number}`])]);
            return { [`${name}.xcarchive`]: { name: `${name}.xcarchive`, form: 'xcarchive' } };
        }
        const asked = Object.keys(GRADLE_FILES).filter((form) => forms.includes(form));
        const wanted = asked.length ? asked : ['apk'];
        const signer = androidSigner(settings);
        run([process.platform === 'win32' ? 'gradlew.bat' : './gradlew', '-I', `${import.meta.dirname}/release.gradle`, ...wanted.map((form) => GRADLE_FILES[form].task)], {
            ...signer, in: `${project.root}/android`, env: { ...signer?.env, ...(number == null ? {} : { CROSSBIND_BUILD_NUMBER: `${number}` }) },
        });
        const made = `${project.root}/android/app/build/outputs`;
        const symbols = `${made}/native-debug-symbols/release/native-debug-symbols.zip`;
        return {
            ...Object.fromEntries(wanted.map((form) => {
                let { file } = GRADLE_FILES[form];
                if (form === 'apk' && !signer) {
                    // Gradle can leave an earlier artifact in place. Follow this build's output metadata.
                    const metadata = `${made}/apk/release/output-metadata.json`;
                    const unsigned = 'app-release-unsigned.apk';
                    if (fs.existsSync(metadata) && JSON.parse(fs.readFileSync(metadata, 'utf8')).elements?.some(item => item.outputFile === unsigned)) {
                        file = 'apk/release/' + unsigned;
                    }
                }
                return [`${made}/${file}`, { name: path.basename(file), form }];
            })),
            ...(wanted.includes('aab') && fs.existsSync(symbols) ? { [symbols]: { name: null, form: 'symbols' } } : {}),
        };
    },
    product: {
        setIn: ({ platform }) => (platform === 'ios' ? {
            id: "in Xcode, as the app target's Bundle Identifier",
            team: "in Xcode, as the app target's Team under Signing & Capabilities, or as this machine's XCODE_DEVELOPMENT_TEAM",
            icon: 'AppIcon in ios/<app>/Images.xcassets',
            encryption: 'ITSAppUsesNonExemptEncryption in ios/<app>/Info.plist',
            privacy: 'NSPrivacyAccessedAPITypes in ios/<app>/PrivacyInfo.xcprivacy',
        } : {
            id: `applicationId in ${GRADLE}`,
            isSigned: `signingConfig of the release build in ${GRADLE}, or this machine's key with crossbind key create android`,
            targetSystem: 'targetSdkVersion in android/build.gradle',
        }),
        ask: { isSigned: askForKey },
        facts: (context) => (context.platform === 'ios' ? iosFacts(context) : androidFacts(context)),
    },
};
