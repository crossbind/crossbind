import fs from 'node:fs';
import path from 'node:path';
import { appLinkParts, appConfig, host } from '../crossbind.js';
import { HERMES } from '../utils/hermes.js';
import resolveAppHostRoot from '../utils/resolveAppHost.js';
import { SIGNING } from './androidGradle.js';
import { TV_MIN_SDK } from '../utils/androidTv.js';
import { mergedVerification } from './mavenVerification.js';

// The ABIs an Android app builds for: phones and Apple silicon's emulators, and the emulators of x86_64 machines.
export const ANDROID_ABIS = ['arm64-v8a', 'x86_64'];
// The Android release the app is compiled against and declares it was tested on.
const TARGET_SDK = 36;
// The one Meta's store takes for a VR app, and the least Google Play takes for Android XR.
const IMMERSIVE_TARGET_SDK = 34;
export const ANDROIDX_WEBKIT = '1.17.1';

const groovyString = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

// The launcher shapes an adaptive icon: the app's icon in the middle of a white square.
const ADAPTIVE_ICON = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@android:color/white" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;

const DAY_NIGHT = '@android:style/Theme.DeviceDefault.DayNight';
// The activity's theme shows app({ window: { backgroundColor } }) until the page paints, and the activity puts it behind the page,
// whose WebView would be white; transparent, which the activity takes for none, without it.
const backgroundValues = (color) => `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="crossbind_background">${color ?? '#00000000'}</color>
    <style name="CrossbindBackground" parent="${DAY_NIGHT}">
        <item name="android:windowBackground">@color/crossbind_background</item>
    </style>
</resources>
`;

// The color while the system is dark, where app({ window: { backgroundColor } }) gives one, which Android takes in place of the other.
const darkBackgroundValues = (color) => `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="crossbind_background">${color}</color>
</resources>
`;

// The network security config of an app whose extension asks for plain http, as one that loads a dev server's pages
// from the network does: the app sends it to any address, which no list of domains can name in advance.
const CLEARTEXT_CONFIG = `<?xml version="1.0" encoding="utf-8"?>
<!-- An extension of the app's asks for plain http (app.android.cleartext): the app sends it to any address. -->
<network-security-config>
    <base-config cleartextTrafficPermitted="true" />
</network-security-config>
`;

// The app's languages, of which Android's settings let its user choose the app's own.
const LANGUAGES = 'crossbind_languages';
const languagesXml = (languages) => `<?xml version="1.0" encoding="utf-8"?>
<locale-config xmlns:android="http://schemas.android.com/apk/res/android">
${languages.map((code) => `    <locale android:name="${code}" />`).join('\n')}
</locale-config>
`;
// The page of such an app takes the new language itself, as language.choose() changes it, in place of the activity's
// start anew, which the page of any other reads navigator.language at.
const withLanguages = (manifest) => manifest
    .replace('<application ', `<application android:localeConfig="@xml/${LANGUAGES}" android:supportsRtl="true" `)
    .replace('|fontScale"', '|fontScale|locale|layoutDirection"');

// The devices of app({ permissions }), which alone the page may ask for, whatever an extension's Java asks Android for.
const permissionValues = (permissions) => `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string-array name="crossbind_permissions">${permissions.map((name) => `\n        <item>${name}</item>`).join('')}
    </string-array>
</resources>
`;

// The Android permissions behind each of app({ permissions }), after the one every app asks for; the activity asks its user
// for them when the page first uses the device.
const INTERNET = '    <uses-permission android:name="android.permission.INTERNET" />';
const ANDROID_PERMISSIONS = {
    camera: ['CAMERA'],
    microphone: ['RECORD_AUDIO', 'MODIFY_AUDIO_SETTINGS'],
    location: ['ACCESS_COARSE_LOCATION', 'ACCESS_FINE_LOCATION'],
};
export const androidPermissions = (permissions) => permissions.flatMap((name) => ANDROID_PERMISSIONS[name]).map((permission) => `android.permission.${permission}`);
// The permissions the app asks for beside INTERNET, each once: app({ permissions })' and its extensions'.
const usesPermissions = (permissions, extensionPermissions) => [...new Set([...androidPermissions(permissions), ...extensionPermissions])]
    .filter((permission) => permission !== 'android.permission.INTERNET')
    .map((permission) => `    <uses-permission android:name="${permission}" />`);
// The hardware Google Play takes those permissions to need, and hides the app from a device without it. The page asks for a
// device as it first uses it, so the app needs none of it, but where an extension's manifest names the hardware itself.
const PERMISSION_FEATURES = { camera: ['camera', 'camera.autofocus'], microphone: ['microphone'], location: ['location'] };
const optionalFeatures = (permissions, manifests) => {
    const named = new Set(manifests.flatMap((text) => [...text.matchAll(/<uses-feature\b[^>]*?\bandroid:name\s*=\s*["']([^"']+)["']/g)])
        .map(([, feature]) => feature));
    return permissions.flatMap((name) => PERMISSION_FEATURES[name]).map((feature) => `android.hardware.${feature}`)
        .filter((feature) => !named.has(feature))
        .map((feature) => `    <uses-feature android:name="${feature}" android:required="false" />`);
};

// The window the app opens in on a headset, a tablet or a desktop, which a phone shows full screen.
const windowLayout = ({ width, height, minWidth, minHeight }) => {
    const sizes = { defaultWidth: width, defaultHeight: height, minWidth, minHeight };
    const attributes = Object.entries(sizes).filter(([, size]) => size).map(([key, size]) => `android:${key}="${size}dp"`);
    return `            <layout ${attributes.join(' ')} />`;
};

// What an extension's own manifest adds to the app's: the elements of its manifest, and those of its application, which
// go inside the app's, whose attributes are the app's alone. The app's manifest declares the android and tools prefixes.
// Of its <manifest>'s attributes it may give the one that lets the app sit on external storage, as Meta's store asks.
const INSTALL_LOCATION = 'android:installLocation';
const APPLICATION_END = '    </application>';
const PREFIXES = ['android', 'tools'];

// A manifest's text without its comments, removed until none is left, as removing one may join others into one.
function withoutComments(text) {
    let current = text;
    let previous;
    do {
        previous = current;
        current = current.replace(/<!--[\s\S]*?-->/g, '');
    } while (current !== previous);
    return current;
}

function manifestParts(name, file) {
    const text = withoutComments(fs.readFileSync(file, 'utf8').replace(/<\?xml[\s\S]*?\?>/, ''));
    const root = /^\s*<manifest\b([^>]*)>([\s\S]*)<\/manifest>\s*$/.exec(text);
    if (!root) throw new Error(`crossbind: the extension ${name}'s manifest ${file} is no <manifest> of elements, as an AndroidManifest.xml is.`);
    const other = [...root[1].matchAll(/xmlns:([\w-]+)/g)].map(([, prefix]) => prefix).find((prefix) => !PREFIXES.includes(prefix));
    if (other) throw new Error(`crossbind: the extension ${name}'s manifest ${file} declares the prefix ${other}, which the app's has not: it takes android and tools.`);
    const location = /\bandroid:installLocation\s*=\s*["']([^"']*)["']/.exec(root[1])?.[1];
    if (location !== undefined && location !== 'auto') {
        throw new Error(`crossbind: the extension ${name}'s manifest ${file} gives its <manifest> ${INSTALL_LOCATION}="${location}", of which it takes auto alone.`);
    }
    const attribute = [...root[1].matchAll(/([\w:.-]+)\s*=/g)].map(([, key]) => key).find((key) => !key.startsWith('xmlns') && key !== INSTALL_LOCATION);
    if (attribute) throw new Error(`crossbind: the extension ${name}'s manifest ${file} gives its <manifest> ${attribute}, which is the app's own.`);
    // The permissions it asks for are those its permissions list, which the app asks for once each.
    if (/<uses-permission[\s/>]/.test(root[2])) {
        throw new Error(`crossbind: the extension ${name}'s manifest ${file} asks for a permission with <uses-permission>, which its app.android.permissions lists, as the app asks for each once.`);
    }
    const applications = [...root[2].matchAll(/<application\b([^>]*?)(?:\/>|>([\s\S]*?)<\/application>)/g)];
    if (applications.length > 1) throw new Error(`crossbind: the extension ${name}'s manifest ${file} holds ${applications.length} <application> elements, of which it takes one.`);
    const [application] = applications;
    if (application && application[1].trim() !== '') {
        throw new Error(`crossbind: the extension ${name}'s manifest ${file} gives its <application> attributes, which are the app's own: it holds what the extension adds to the app's alone.`);
    }
    return { manifest: application ? root[2].replace(application[0], '') : root[2], application: application?.[2] ?? '', isMovable: location !== undefined };
}

// An extension's elements, as the app's manifest holds them, at the indentation of their place there.
function indented(text, indent) {
    const lines = text.split('\n').filter((line, index, all) => line.trim() !== '' || (index > all.findIndex((one) => one.trim() !== '')
        && index < all.findLastIndex((one) => one.trim() !== '')));
    const margin = Math.min(...lines.filter((line) => line.trim() !== '').map((line) => /^[ \t]*/.exec(line)[0].length));
    return lines.map((line) => (line.trim() === '' ? '' : `${indent}${line.slice(margin).trimEnd()}`)).join('\n');
}

// What the activity opens, from a browser or a file manager as well, before the end of the activity's element.
const ACTIVITY_END = '        </activity>';
const viewFilter = (data, isVerified = false) => [
    `            <intent-filter${isVerified ? ' android:autoVerify="true"' : ''}>`,
    '                <action android:name="android.intent.action.VIEW" />',
    '                <category android:name="android.intent.category.DEFAULT" />',
    '                <category android:name="android.intent.category.BROWSABLE" />',
    ...data.map((attributes) => `                <data ${attributes} />`),
    '            </intent-filter>',
].join('\n');
// The links of the app's schemes.
const urlFilter = (schemes) => viewFilter(schemes.map((scheme) => `android:scheme="${scheme}"`));
// The files of the app's types, which other apps hand it as content: addresses alone, as a file: one would have the app
// read its own: by their MIME types, as Android matches what a content provider gives, else by their names' extensions,
// which a provider's path shows or not; .*\\. takes one dot, and Android's pattern a single match.
const fileFilters = (fileTypes) => fileTypes.map(({ extensions, mimeTypes }) => viewFilter(['android:scheme="content"', ...(mimeTypes.length > 0
    ? mimeTypes.map((mime) => `android:mimeType="${mime}"`)
    : ['android:host="*"', 'android:mimeType="*/*"', ...extensions.flatMap((ending) => [`android:pathPattern=".*\\\\.${ending}"`, `android:pathPattern=".*\\\\..*\\\\.${ending}"`])])]));
// The https links of app({ links }), which Android verifies against each site's assetlinks.json.
const linkFilters = (links) => links.map((link) => {
    const { host, path: prefix } = appLinkParts(link);
    return viewFilter(['android:scheme="https"', `android:host="${host}"`, ...(prefix ? [`android:pathPrefix="${prefix}"`] : [])], true);
});

// The app's quick actions, Android's static shortcuts of its icon, which shows the app's icon beside each, or the
// launcher's own without one: Android empties a static shortcut's task first, so a tap starts the host's trampoline,
// which hands it to the activity that runs, with its page. Each label is a resource, as Android takes none other.
const SHORTCUTS_META = '            <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts" />';
const shortcutsXml = (items, id, icon) => `<?xml version="1.0" encoding="utf-8"?>
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
${items.map(({ type }, index) => [
        `    <shortcut android:shortcutId="${type}"${icon ? ` android:icon="${icon}"` : ''} android:shortcutShortLabel="@string/crossbind_shortcut_${index}">`,
        `        <intent android:action="dev.crossbind.app.SHORTCUT" android:targetPackage="${id}" android:targetClass="dev.crossbind.app.CrossbindShortcutActivity">`,
        // Android reads an extra's value of digits, or true or false, as a number or a boolean: after a prefix, each is text.
        `            <extra android:name="dev.crossbind.app.shortcut" android:value="type:${type}" />`,
        '        </intent>',
        '    </shortcut>',
    ].join('\n')).join('\n')}
</shortcuts>
`;
// Text as a string resource holds it as it is: XML's escapes, and a backslash before what aapt reads otherwise, a quote,
// an apostrophe, a backslash and an @ or a ? that starts it after any space; formatted="false" keeps a % as it is.
const androidText = (text) => text.replace(/[\\'"]/g, '\\$&').replace(/^(\s*)([@?])/, '$1\\$2').replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
const shortcutLabels = (items) => `<?xml version="1.0" encoding="utf-8"?>
<resources>
${items.map(({ title }, index) => `    <string name="crossbind_shortcut_${index}" formatted="false">${androidText(title)}</string>`).join('\n')}
</resources>
`;

// What a TV's own list of apps opens the app by, and what no TV has, which Google Play takes an app that says nothing to need.
const TV_BANNER = 'crossbind_banner';
const TV_FEATURES = [
    '    <uses-feature android:name="android.software.leanback" android:required="true" />',
    '    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />',
    '    <uses-feature android:name="android.hardware.faketouch" android:required="false" />',
];
const onTv = (manifest) => manifest
    .replace('<application ', `$&android:banner="@drawable/${TV_BANNER}" `)
    .replace('<category android:name="android.intent.category.LAUNCHER" />', '$&\n                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />');

// The class of each extension's Java, which the activity calls by the extension's name, in the extensions' order.
const extensionsJava = (java) => `// crossbind writes this file from the app's extensions: the class of each one's Java, under its name, and the holder of
// each of the host's roles it holds.
package dev.crossbind.app;

import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;

final class Extensions {
    // In the order of the app's extensions, in which each hears what the activity does.
    static final Map<String, Extension> ALL;
    // By the role, as page-dialogs, whose requests the activity hands its holder's Java.
    static final Map<String, Extension> ROLES;

    static {
        Map<String, Extension> all = new LinkedHashMap<>();${java.map(({ name, className }) => `
        all.put(${JSON.stringify(name)}, new ${className}());`).join('')}
        ALL = Collections.unmodifiableMap(all);
        Map<String, Extension> roles = new HashMap<>();${java.flatMap(({ name, roles = [] }) => roles.map((role) => `
        roles.put(${JSON.stringify(role)}, all.get(${JSON.stringify(name)}));`)).join('')}
        ROLES = Collections.unmodifiableMap(roles);
    }

    private Extensions() {}
}
`;

const buildGradle = ({ id, label, version, abis, icon, launchMode, theme, minSdk, targetSdk, libraries = [] }) => `// crossbind writes this project anew on every build: the module comes prebuilt in src/main/jniLibs/, and the app's
// files are in src/main/assets/app/.
plugins {
    id 'com.android.application'
}

android {
    namespace 'dev.crossbind.app'
    compileSdk ${TARGET_SDK}

    defaultConfig {
        applicationId ${groovyString(id)}
        // The module's libraries are built against this API level.
        minSdk ${minSdk}
        targetSdk ${targetSdk}
        versionCode ${version.code}
        versionName ${groovyString(version.name)}
        manifestPlaceholders = [appName: ${groovyString(label)}, appIcon: ${groovyString(icon)}, launchMode: ${groovyString(launchMode)}, appTheme: ${groovyString(theme)}]
        ndk {
            abiFilters ${abis.map(groovyString).join(', ')}
        }
    }

    // A release is signed with the upload key crossbind's environment names, else with the debug key.
    signingConfigs {
        release {
            def keystore = System.getenv('${SIGNING.keystore}')
            if (keystore) {
                storeFile file(keystore)
                storePassword System.getenv('${SIGNING.password}')
                keyAlias System.getenv('${SIGNING.alias}')
                keyPassword System.getenv('${SIGNING.keyPassword}') ?: System.getenv('${SIGNING.password}')
            }
        }
    }

    buildTypes {
        release {
            signingConfig System.getenv('${SIGNING.keystore}') ? signingConfigs.release : signingConfigs.debug
        }
    }

    // Release builds skip lint's vital checks, whose tools crossbind's android-app image leaves out: the module's code is
    // crossbind's own.
    lint {
        checkReleaseBuilds false
    }

    packaging {
        jniLibs {
            // Hermes brings fbjni, and with it an older libc++_shared.so; the module's is the NDK's it was built with.
            pickFirsts += ['**/libc++_shared.so']${libraries.length > 1 ? `
            // Two of these libraries may each bring OpenXR's loader, with the same functions: either one does.
            pickFirsts += ['**/libopenxr_loader.so']` : ''}
            // The libraries come stripped, and stripping them again would take an NDK of the plugin's own.
            keepDebugSymbols += ['**/*.so']
        }
    }

    // The page keeps all its files, an _app directory or a .well-known one among them, which Android leaves out by default.
    androidResources {
        ignoreAssetsPattern = '!.svn:!.git:!.ds_store:!*.scc:!CVS:!thumbs.db:!picasa.ini:!*~'
    }

    compileOptions {
        sourceCompatibility JavaVersion.VERSION_17
        targetCompatibility JavaVersion.VERSION_17
    }
}

dependencies {
    // Hermes' release build in every variant: it is the one the host links against.
    implementation('com.facebook.hermes:hermes-android:${HERMES.version}') {
        attributes {
            attribute(com.android.build.api.attributes.BuildTypeAttr.ATTRIBUTE, objects.named(com.android.build.api.attributes.BuildTypeAttr, 'release'))
        }
    }
    implementation 'androidx.webkit:webkit:${ANDROIDX_WEBKIT}'
${libraries.map((library) => `    implementation '${library}'\n`).join('')}}
`;

// An Android app as a Gradle project, written anew from the parts its ABI targets built: each brings its libraries,
// the first also the app's files. Gradle adds Hermes, androidx.webkit and its extensions' libraries from Maven, and makes
// the APK or the bundle.
// The icons given are the files of the app's launcher icon under res/; without them it has the system's. Each of java
// is an extension's folder of Java sources, by package, which the app's sources take beside the activity, and the
// class in it the activity calls.
export default function writeGradleProject(to, {
    parts, id, label, version, icons = null, urlSchemes = [], fileTypes = [], links = [], shortcutItems = [], background = null, darkBackground = null,
    permissions = [], java = [], extensionPermissions = [], manifests = [], resources = [], assets = [], maven = [], cleartext = false, strings = {}, languages = [], window = null,
    banner = null, targetSystem,
}) {
    const { name } = appConfig().general;
    if (parts.length === 0) throw new Error(`crossbind: no part of the Android app ${name} is built, so there is no Gradle project to write.`);
    // What the extensions add is read before the project goes, which a manifest crossbind refuses then leaves as it was.
    const added = manifests.map(({ name: extension, file }) => manifestParts(extension, file));
    // Only immersive OpenXR apps need a headset.
    const immersive = extensionPermissions.includes('org.khronos.openxr.permission.OPENXR')
        && added.some((part) => /<uses-feature\b(?=[^>]*android:name=["']android\.hardware\.vr\.headtracking["'])[^>]*android:required=["']true["']/.test(part.manifest));
    if (immersive && window) throw new Error(`crossbind: ${window.owner} gives the app a window, and an immersive OpenXR app has none: list one of them in crossbind.config.js.`);
    if (window?.hybrid && !extensionPermissions.includes('org.khronos.openxr.permission.OPENXR')) {
        throw new Error('crossbind: quest({ hybrid: true }) needs openxr() from @crossbind/extension-openxr/app in crossbind.config.js.');
    }
    // An app whose extensions ask Maven for libraries checks every file Gradle resolves, which it then resolves online.
    const verification = maven.length > 0 ? mergedVerification(
        fs.readFileSync(path.join(resolveAppHostRoot(), 'android-verification-metadata.xml'), 'utf8'),
        maven.map(({ name: extension, verification: file }) => ({ name: extension, xml: fs.readFileSync(file, 'utf8') })),
    ) : null;
    // The project's folder stays, emptied: a container that holds it, as a development session's Gradle does, may for a
    // moment see a folder made anew as the one removed, and Gradle starts there in a folder that is gone.
    fs.mkdirSync(to, { recursive: true });
    fs.readdirSync(to).forEach((entry) => fs.rmSync(path.join(to, entry), { recursive: true, force: true }));
    fs.cpSync(path.join(resolveAppHostRoot(), 'android'), to, { recursive: true });
    if (verification) fs.writeFileSync(path.join(to, 'gradle', 'verification-metadata.xml'), verification);
    const main = path.join(to, 'app', 'src', 'main');
    const libraries = [...new Set(maven.flatMap(({ coordinates }) => coordinates))];
    const manifest = path.join(main, 'AndroidManifest.xml');
    let text = fs.readFileSync(manifest, 'utf8');
    // Both categories belong to the launcher's MAIN filter, which an extension cannot add a second time.
    if (immersive) {
        text = text.replace('<activity android:name="dev.crossbind.app.CrossbindActivity"',
            '$& android:screenOrientation="landscape" android:resizeableActivity="false" android:excludeFromRecents="true"')
            .replace('<category android:name="android.intent.category.LAUNCHER" />', [
                '$&',
                '                <category android:name="org.khronos.openxr.intent.category.IMMERSIVE_HMD" />',
                '                <category android:name="com.oculus.intent.category.VR" />',
            ].join('\n'));
    } else if (window?.hybrid) {
        text = text.replace('<category android:name="android.intent.category.LAUNCHER" />', [
            '$&',
            '                <category android:name="android.intent.category.DEFAULT" />',
            '                <category android:name="com.oculus.intent.category.2D" />',
        ].join('\n'));
    }
    if (banner) text = onTv(text);
    if (added.some((part) => part.isMovable)) text = text.replace('<manifest ', `$&${INSTALL_LOCATION}="auto" `);
    // Both AARs claim the same two application attributes. Preserve both sets of exclusions
    // for cloud backup and device transfer when the manifest merger cannot pick one.
    if (libraries.some((id) => id.startsWith('io.adapty:android-sdk:'))
        && libraries.some((id) => id.startsWith('com.appsflyer:af-android-sdk:'))) {
        const exclusions = [
            '<exclude domain="sharedpref" path="AdaptySDKPrefs.xml"/>',
            '<exclude domain="sharedpref" path="appsflyer-data"/>',
            '<exclude domain="sharedpref" path="appsflyer-purchase-data"/>',
            '<exclude domain="database" path="afpurchases.db"/>',
        ].join('\n');
        const xml = path.join(main, 'res', 'xml');
        fs.writeFileSync(path.join(xml, 'crossbind_backup.xml'), `<full-backup-content>
${exclusions}
</full-backup-content>
`);
        fs.writeFileSync(path.join(xml, 'crossbind_extraction.xml'), `<data-extraction-rules>
    <cloud-backup>
${exclusions}
    </cloud-backup>
    <device-transfer>
${exclusions}
    </device-transfer>
</data-extraction-rules>
`);
        text = text.replace('<application ', `<application android:fullBackupContent="@xml/crossbind_backup"
        android:dataExtractionRules="@xml/crossbind_extraction"
        tools:replace="android:fullBackupContent,android:dataExtractionRules" `);
    }
    if (languages.length > 0) {
        fs.writeFileSync(path.join(main, 'res', 'xml', `${LANGUAGES}.xml`), languagesXml(languages));
        text = withLanguages(text);
    }
    if (!text.includes(ACTIVITY_END) || !text.includes(INTERNET) || !text.includes(APPLICATION_END)) {
        throw new Error(`crossbind: ${manifest}, from the app host, has no activity or permissions to give app({ urlSchemes }) and app({ permissions }): update @crossbind/extension-app to match crossbind.`);
    }
    const own = (key, indent) => added.map((part) => part[key]).filter((part) => part.trim() !== '').map((part) => indented(part, indent));
    // A replacer, as the extensions' text may hold what a replacement string reads as a pattern, as $&.
    fs.writeFileSync(manifest, text
        .replace(INTERNET, () => [
            INTERNET, ...usesPermissions(permissions, extensionPermissions), ...(banner ? TV_FEATURES : []), ...own('manifest', '    '),
            ...optionalFeatures(permissions, added.map((part) => part.manifest)),
        ].join('\n'))
        .replace(ACTIVITY_END, () => [
            ...(urlSchemes.length > 0 ? [urlFilter(urlSchemes)] : []), ...fileFilters(fileTypes), ...linkFilters(links),
            ...(shortcutItems.length > 0 ? [SHORTCUTS_META] : []), ...(window ? [windowLayout(window)] : []), ACTIVITY_END,
        ].join('\n'))
        .replace(APPLICATION_END, () => [...own('application', '        '), APPLICATION_END].join('\n')));
    fs.writeFileSync(path.join(main, 'java', 'dev', 'crossbind', 'app', 'Extensions.java'), extensionsJava(java));
    // The Java and Kotlin sources of an extension's folder alone, which may hold its manifest and resources as well: the
    // Android Gradle plugin compiles Kotlin beside the Java.
    java.forEach(({ name: extension, dir }) => {
        const sources = path.join(main, 'java');
        const files = fs.readdirSync(dir, { recursive: true }).filter((file) => /\.(java|kt)$/.test(file) && fs.statSync(path.join(dir, file), { throwIfNoEntry: false })?.isFile());
        files.forEach((file) => {
            if (fs.existsSync(path.join(sources, file))) {
                throw new Error(`crossbind: the extension ${extension} has ${file} in its Java, which the app's Gradle project has already.`);
            }
        });
        files.forEach((file) => {
            fs.mkdirSync(path.dirname(path.join(sources, file)), { recursive: true });
            fs.copyFileSync(path.join(dir, file), path.join(sources, file));
        });
    });
    parts.forEach(({ arch, dir }) => fs.cpSync(path.join(dir, 'lib'), path.join(main, 'jniLibs', arch), { recursive: true }));
    // A release keeps its libraries as linked beside the stripped ones it ships, for Google Play's crash reports.
    parts.filter(({ dir }) => fs.existsSync(path.join(dir, 'symbols')))
        .forEach(({ arch, dir }) => fs.cpSync(path.join(dir, 'symbols'), path.join(to, 'symbols', arch), { recursive: true }));
    fs.cpSync(path.join(parts[0].dir, 'app'), path.join(main, 'assets', 'app'), { recursive: true });
    if (icons) {
        Object.entries({ ...icons, 'mipmap-anydpi/ic_launcher.xml': ADAPTIVE_ICON }).forEach(([file, content]) => {
            fs.mkdirSync(path.dirname(path.join(main, 'res', file)), { recursive: true });
            fs.writeFileSync(path.join(main, 'res', file), content);
        });
    }
    if (banner) {
        fs.mkdirSync(path.join(main, 'res', 'drawable-xhdpi'), { recursive: true });
        fs.copyFileSync(banner, path.join(main, 'res', 'drawable-xhdpi', `${TV_BANNER}.png`));
    }
    fs.mkdirSync(path.join(main, 'res', 'values'), { recursive: true });
    fs.writeFileSync(path.join(main, 'res', 'values', 'background.xml'), backgroundValues(background));
    if (background && darkBackground) {
        fs.mkdirSync(path.join(main, 'res', 'values-night'), { recursive: true });
        fs.writeFileSync(path.join(main, 'res', 'values-night', 'background.xml'), darkBackgroundValues(darkBackground));
    }
    fs.writeFileSync(path.join(main, 'res', 'values', 'permissions.xml'), permissionValues(permissions));
    if (Object.keys(strings).length) {
        const items = Object.entries(strings).map(([key, value]) => `    <string name="${key}" translatable="false">${value}</string>`);
        fs.writeFileSync(path.join(main, 'res', 'values', 'extension_ids.xml'), ['<resources>', ...items, '</resources>', ''].join('\n'));
    }
    if (cleartext) fs.writeFileSync(path.join(main, 'res', 'xml', 'network_security_config.xml'), CLEARTEXT_CONFIG);
    if (shortcutItems.length > 0) {
        fs.mkdirSync(path.join(main, 'res', 'xml'), { recursive: true });
        fs.writeFileSync(path.join(main, 'res', 'xml', 'shortcuts.xml'), shortcutsXml(shortcutItems, id, icons ? '@mipmap/ic_launcher' : null));
        fs.writeFileSync(path.join(main, 'res', 'values', 'shortcuts.xml'), shortcutLabels(shortcutItems));
    }
    // An extension's resources and assets join the app's, of which they replace none.
    const join = (what, into) => ({ name: extension, dir }) => {
        fs.readdirSync(dir, { recursive: true }).forEach((file) => {
            if (fs.statSync(path.join(into, file), { throwIfNoEntry: false })?.isFile()) {
                throw new Error(`crossbind: the extension ${extension} has ${file} in its ${what}, which the app's Gradle project has already.`);
            }
        });
        fs.cpSync(dir, into, { recursive: true });
    };
    resources.forEach(join('resources', path.join(main, 'res')));
    const taker = assets.find(({ dir }) => fs.existsSync(path.join(dir, 'app')));
    if (taker) throw new Error(`crossbind: the extension ${taker.name} has app/ in its assets, which is the app's own.`);
    assets.forEach(join('assets', path.join(main, 'assets')));
    fs.writeFileSync(path.join(to, 'app', 'build.gradle'), buildGradle({
        id, label, version, abis: parts.map(({ arch }) => arch), icon: icons ? '@mipmap/ic_launcher' : '@android:drawable/sym_def_app_icon',
        launchMode: immersive || urlSchemes.length + fileTypes.length + links.length + shortcutItems.length > 0 ? 'singleTask' : 'standard',
        theme: immersive ? '@android:style/Theme.Black.NoTitleBar.Fullscreen' : background ? '@style/CrossbindBackground' : DAY_NIGHT,
        minSdk: banner ? TV_MIN_SDK : host().minimum('android'),
        targetSdk: targetSystem ?? (immersive ? IMMERSIVE_TARGET_SDK : TARGET_SDK), libraries,
    }));
    return to;
}
