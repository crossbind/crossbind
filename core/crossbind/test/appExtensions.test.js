import './hostFixture.js';
import { partsOf } from '../../../extensions/app/src/product/parts.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, describe, expect, test } from 'vitest';
import descriptorPage from '../../../landing/src/reference/pages/extension-api/descriptor.js';
import {
    EXTENSION_CONTRACT, OLDEST_EXTENSION_CONTRACT, checkedExtension as checked, checkedPackageSource, listedExtension, withoutNamed,
} from '../src/utils/extensions.js';
import {
    archiveSources, checkedPart, extensionCmakeArgs, extensionPart, linuxDepends, mergedEntitlements, mergedPlist, mergedPrivacy, prohibitedLines, registrationSource, withPart,
} from '../../../extensions/app/src/utils/appExtensions.js';

function checkedExtension({ app, ...extension }, root, where) {
    return { ...checked(extension, root, where), app: checkedPart(app ?? {}, root, where) };
}

test("the app host's header and Java advertise the newest contract the build takes", () => {
    const host = upath.resolve(import.meta.dirname, '../../../extensions/app');
    const header = fs.readFileSync(upath.join(host, 'cpp/include/crossbind/extension.h'), 'utf8');
    expect(Number(header.match(/^#define CROSSBIND_EXTENSION_CONTRACT (\d+)$/m)?.[1])).toBe(EXTENSION_CONTRACT);
    const java = fs.readFileSync(upath.join(host, 'android/app/src/main/java/dev/crossbind/app/Extension.java'), 'utf8');
    expect(Number(java.match(/^ {4}int CONTRACT = (\d+);$/m)?.[1])).toBe(EXTENSION_CONTRACT);
});

test('the reference lists each contract the build takes', () => {
    const { blocks } = descriptorPage;
    const [range, versions] = blocks.slice(blocks.findIndex(({ id }) => id === 'versions') + 1);
    const taken = Array.from({ length: EXTENSION_CONTRACT - OLDEST_EXTENSION_CONTRACT + 1 }, (_, index) => OLDEST_EXTENSION_CONTRACT + index);
    expect(range.text).toContain(`takes versions \`${OLDEST_EXTENSION_CONTRACT}\` to \`${EXTENSION_CONTRACT}\``);
    expect(versions.items.map(({ name }) => name)).toEqual(taken.map((version) => `\`${version}\``));
});

const roots = [];

// A folder whose extensions/ holds these folders, each with the files it names.
function hostWith(extensions) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-extensions-'));
    roots.push(root);
    Object.entries(extensions).forEach(([folder, { files = [] }]) => {
        const dir = path.join(root, 'extensions', folder);
        fs.mkdirSync(dir, { recursive: true });
        files.forEach((file) => {
            if (file.endsWith('/')) {
                fs.mkdirSync(path.join(dir, file), { recursive: true });
                return;
            }
            fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
            fs.writeFileSync(path.join(dir, file), '');
        });
    });
    return root;
}

function checkedParts(extensions) {
    const root = hostWith(extensions);
    return Object.entries(extensions).map(([name, { json }]) =>
        checkedExtension(json, upath.join(root, 'extensions', name), name));
}

afterEach(() => roots.splice(0).forEach((root) => fs.rmSync(root, { recursive: true, force: true })));

const DIALOG = {
    json: {
        name: 'dialog',
        app: {
            sources: ['native/dialog.cpp'],
            macos: { sources: ['native/darwin.mm'], frameworks: ['UniformTypeIdentifiers'] },
            windows: { sources: ['native/windows.cpp'], libraries: ['comctl32'] },
            android: { java: 'android/', class: 'dev.crossbind.extension.dialog.DialogExtension' },
        },
    },
    files: [
        'native/dialog.cpp', 'native/darwin.mm', 'native/windows.cpp', 'android/dev/crossbind/extension/dialog/DialogExtension.java',
        'android/AndroidManifest.xml', 'android/res/', 'third_party/LICENSE',
    ],
};

describe('without', () => {
    test("leaves out the host's own it names, and the rest as they are, as the names of libraries, which the graph leaves out", () => {
        const own = [{ name: 'dialog' }, { name: 'menu' }];
        expect(withoutNamed(own)).toEqual(own);
        expect(withoutNamed(own, {})).toEqual(own);
        expect(withoutNamed(own, { without: ['menu', 'Lerc'] })).toEqual([{ name: 'dialog' }]);
    });
});

describe('an extension', () => {
    const root = () => hostWith({ dialog: DIALOG }) && path.join(roots.at(-1), 'extensions', 'dialog');
    const check = (app, name = 'dialog') => () => checkedExtension({ name, app }, root(), 'dialog');

    test('is named in lowercase letters and digits, which dashes may join', () => {
        for (const name of ['Dialog', 'dialog_box', '-dialog', 'dialog-', '1dialog', '']) {
            expect(check({}, name)).toThrow('crossbind: dialog has no name of lowercase letters and digits, which dashes may join.');
        }
        expect(check({}, 'secure-storage2')).not.toThrow();
    });

    test('adds parts of the platforms an app builds for alone, each of what that platform takes', () => {
        expect(check({ web: {} })).toThrow("crossbind: dialog's app takes sources, includes, defines, files, urlSchemes, fileTypes, links, activityTypes, shortcutItems, licenses and macos, ios, linux, windows, android; web is none of them.");
        expect(check({ linux: { frameworks: ['Gtk'] } })).toThrow("crossbind: dialog's app.linux takes sources, includes, defines, files, libraries, packages, depends; frameworks is none of them.");
        expect(check({ android: { entitlements: {} } })).toThrow("crossbind: dialog's app.android takes sources, includes, defines, files, libraries, java, class, permissions, manifest, hybridManifests, resources, assets, maven, verification, cleartext, strings, window, prohibitedPermissions, tv; entitlements is none of them.");
    });

    test('takes only local and distinct hybrid manifests', () => {
        const file = 'android/AndroidManifest.xml';
        expect(check({ android: { hybridManifests: [file] } })().app.android.hybridManifests.map((one) => upath.normalize(one))).toEqual([file]);
        for (const hybridManifests of [file, [], [file, file], [file, './' + file], ['../outside.xml'], ['missing.xml']]) {
            expect(check({ android: { hybridManifests } })).toThrow(/android\.hybridManifests/);
        }
        expect(check({ android: { window: { width: 800, height: 600, hybrid: 'true' } } })).toThrow(/android\.window/);
    });

    test("carries files and folders of its own, every platform's and each one's, which keep their places, and no link", () => {
        const dir = root();
        fs.mkdirSync(path.join(dir, 'models', 'eng'), { recursive: true });
        fs.writeFileSync(path.join(dir, 'models', 'eng', 'eng.bin'), '');
        fs.writeFileSync(path.join(dir, 'words.txt'), '');
        const carry = (app) => () => checkedExtension({ name: 'dialog', app }, dir, 'dialog');

        expect(carry({ files: ['models/', 'words.txt'], android: { files: ['words.txt'] } })().app).toEqual({ files: ['models', 'words.txt'], android: { files: ['words.txt'] } });
        expect(carry({ files: 'models/' })).toThrow("crossbind: dialog's app.files is no list of the files and folders the extension carries.");
        expect(carry({ files: ['../outside.txt'] })).toThrow("crossbind: dialog's app.files names \"../outside.txt\", which is no path inside the extension's folder.");
        expect(carry({ ios: { files: ['missing.bin'] } })).toThrow("crossbind: dialog's app.ios.files names missing.bin, which is no file or folder of the extension's.");
        const outside = root();
        fs.symlinkSync(outside, upath.join(dir, 'models', 'eng', 'keys'));
        expect(carry({ files: ['models/'] })).toThrow(`crossbind: dialog's app.files names models/, which holds the link ${path.join('models', 'eng', 'keys')}: an app carries no link, which could reach any file of the machine it is built on.`);
        expect(carry({ files: ['models/eng/keys/x'] })).toThrow("crossbind: dialog's app.files names models/eng/keys/x, which is no file or folder of the extension's.");
        fs.writeFileSync(path.join(outside, 'secret.txt'), '');
        fs.symlinkSync(outside, path.join(dir, 'home'));
        expect(carry({ files: ['home/secret.txt'] })).toThrow("crossbind: dialog's app.files names home/secret.txt, which a link leads out of the extension's folder: an app carries no link, which could reach any file of the machine it is built on.");
    });

    test("declares the schemes whose links its native code gets, by app({ urlSchemes })' rules", () => {
        expect(check({ urlSchemes: ['myapp.oauth'] })()).toMatchObject({ app: { urlSchemes: ['myapp.oauth'] } });
        expect(check({ urlSchemes: 'myapp' })).toThrow("crossbind: dialog's app.urlSchemes \"myapp\" is no list of schemes, as ['myapp'] is.");
        expect(check({ urlSchemes: ['MyApp'] })).toThrow("crossbind: dialog's app.urlSchemes takes schemes of a lowercase letter");
        expect(check({ urlSchemes: ['https'] })).toThrow("crossbind: dialog's app.urlSchemes cannot take https");
        expect(check({ urlSchemes: ['myapp', 'myapp'] })).toThrow("crossbind: dialog's app.urlSchemes lists a scheme twice");
    });

    test("declares the types of the user activities its native code continues, by app.activityTypes' rules", () => {
        expect(check({ activityTypes: ['com.example.notes.open'] })()).toMatchObject({ app: { activityTypes: ['com.example.notes.open'] } });
        expect(check({ activityTypes: 'com.example.notes.open' })).toThrow("crossbind: dialog's app.activityTypes \"com.example.notes.open\" is no list of user activity types");
        expect(check({ activityTypes: ['NSUserActivityTypeBrowsingWeb'] })).toThrow("crossbind: dialog's app.activityTypes cannot take NSUserActivityTypeBrowsingWeb");
    });

    test("declares the quick actions whose taps its native code gets, by app.shortcutItems' rules", () => {
        expect(check({ shortcutItems: [{ type: 'scan', title: 'Scan' }] })()).toMatchObject({ app: { shortcutItems: [{ type: 'scan', title: 'Scan', subtitle: null, icon: null }] } });
        expect(check({ shortcutItems: { type: 'scan' } })).toThrow("crossbind: dialog's app.shortcutItems {\"type\":\"scan\"} is no list of quick actions");
        expect(check({ shortcutItems: [{ type: 'scan' }] })).toThrow("crossbind: dialog's app.shortcutItems[0].title is no text, which the system shows.");
    });

    test("reaches its Java through one class in a package, whose source in Java or Kotlin its Java's folder holds", () => {
        const DIALOG_CLASS = 'dev.crossbind.extension.dialog.DialogExtension';
        for (const android of [{ java: 'android/' }, { class: DIALOG_CLASS }]) {
            expect(check({ android })).toThrow("crossbind: dialog's app.android takes java and class together: the folder of its Java and the Extension class in it the app calls.");
        }
        expect(check({ android: { java: 'android/', class: 'DialogExtension' } }))
            .toThrow("crossbind: dialog's app.android.class names DialogExtension, which is no Java class in a package.");
        const missing = path.join('android/', 'dev', 'crossbind', 'extension', 'dialog', 'Missing');
        expect(check({ android: { java: 'android/', class: 'dev.crossbind.extension.dialog.Missing' } }))
            .toThrow(`crossbind: dialog's app.android.class names dev.crossbind.extension.dialog.Missing, which has no source ${missing}.java or ${missing}.kt.`);
        expect(check({ android: { java: 'android/', class: DIALOG_CLASS } })).not.toThrow();
        const kotlin = root();
        fs.writeFileSync(path.join(kotlin, 'android', 'dev', 'crossbind', 'extension', 'dialog', 'KotlinExtension.kt'), '');
        expect(() => checkedExtension({ name: 'dialog', app: { android: { java: 'android/', class: 'dev.crossbind.extension.dialog.KotlinExtension' } } }, kotlin, 'dialog'))
            .not.toThrow();
    });

    test("takes a Linux part's Ubuntu packages by architecture, file and SHA-256, and the Debian packages the app needs", () => {
        const sha = '971297916405f1f184ec0ee5f18734b448a80b45813fe40ff2e00b77609689e7';
        expect(check({ linux: { packages: [`arm64 libzstd-dev_1.4.8+dfsg-3build1_arm64.deb ${sha}`, `amd64 tzdata_2024a-0ubuntu0.22.04_all.deb ${sha}`], depends: ['libzstd1 (>= 1.4)'] } }))
            .not.toThrow();
        for (const line of [`amd64 libzstd-dev_1.4.8_arm64.deb ${sha}`, `i386 libzstd-dev_1.4.8_i386.deb ${sha}`, 'amd64 libzstd-dev_1.4.8_amd64.deb abc', `amd64 ../evil_1_amd64.deb ${sha}`]) {
            expect(check({ linux: { packages: [line] } })).toThrow('which is no "<arch> <file> <sha256>" of an Ubuntu 22.04 package of amd64 or arm64');
        }
        expect(check({ linux: { depends: ['libzstd1; reboot'] } })).toThrow("crossbind: dialog's app.linux.depends is no list of the Debian packages the app needs");
        expect(check({ macos: { packages: [] } })).toThrow('packages is none of them');
    });

    test("takes an Android part's Maven libraries of one version each, with the verification metadata of their files", () => {
        const dir = root();
        fs.writeFileSync(path.join(dir, 'android', 'verification-metadata.xml'), '');
        const withMaven = (android) => () => checkedExtension({ name: 'dialog', app: { android } }, dir, 'dialog');
        expect(withMaven({ maven: ['javax.inject:javax.inject:1', 'androidx.core:core:1.13.1@aar'], verification: 'android/verification-metadata.xml' })).not.toThrow();
        for (const maven of [['javax.inject:javax.inject:1.+'], ['javax.inject:javax.inject'], 'javax.inject:javax.inject:1', ['javax.inject:javax.inject:[1,2)']]) {
            expect(withMaven({ maven, verification: 'android/verification-metadata.xml' }))
                .toThrow("crossbind: dialog's app.android.maven is no list of Maven libraries of one version each, as ['javax.inject:javax.inject:1'].");
        }
        expect(withMaven({ maven: ['javax.inject:javax.inject:1'] })).toThrow("crossbind: dialog's app.android takes maven and verification together");
        expect(withMaven({ verification: 'android/verification-metadata.xml' })).toThrow("crossbind: dialog's app.android takes maven and verification together");
    });

    test('compiles its own C++ everywhere, and Objective-C++ on Apple platforms alone', () => {
        expect(check({ sources: ['native/darwin.mm'] })).toThrow("crossbind: dialog's app.sources names native/darwin.mm, which is no C or C++ source.");
        expect(check({ linux: { sources: ['native/darwin.mm'] } })).toThrow("crossbind: dialog's app.linux.sources names native/darwin.mm, which is no C or C++ source.");
        expect(check({ ios: { sources: ['native/darwin.mm'] } })).not.toThrow();
        expect(check({ sources: ['native/missing.cpp'] })).toThrow("crossbind: dialog's app.sources names native/missing.cpp, which is no file of the extension's.");
        // A C source passes on every platform, and Objective-C on Apple's alone, where the file is there.
        expect(check({ sources: ['native/glue.c'] })).toThrow("crossbind: dialog's app.sources names native/glue.c, which is no file of the extension's.");
        expect(check({ linux: { sources: ['native/glue.m'] } })).toThrow('which is no C or C++ source.');
        expect(check({ macos: { sources: ['native/glue.m'] } })).toThrow("crossbind: dialog's app.macos.sources names native/glue.m, which is no file of the extension's.");
    });

    test('compiles with folders of its own its includes are found in, and with macros, every platform\'s and its own', () => {
        expect(check({ includes: ['native'], defines: ['DIALOG_LEGACY', 'DIALOG_LIMIT=10'], linux: { defines: ['DIALOG_GTK=3'] } })()).toMatchObject({
            app: { includes: ['native'], defines: ['DIALOG_LEGACY', 'DIALOG_LIMIT=10'], linux: { defines: ['DIALOG_GTK=3'] } },
        });
        expect(check({ includes: ['.'] })()).toMatchObject({ app: { includes: ['.'] } });
        expect(check({ includes: ['native/dialog.cpp'] })).toThrow("crossbind: dialog's app.includes names native/dialog.cpp, which is no folder of the extension's.");
        expect(check({ includes: ['../include'] })).toThrow("which is no path inside the extension's folder.");
        for (const defines of ['DIALOG=1', ['1DIALOG'], ['DIALOG=a b'], ['DIALOG="x"'], [42]]) {
            expect(check({ defines })).toThrow("crossbind: dialog's app.defines is no list of macros, each NAME or NAME=value, a value of letters, digits and _.+- alone.");
        }
    });

    test("gives an Apple app Info.plist keys, and an iOS app reasons for Apple's required reason API", () => {
        const plist = { NSContactsUsageDescription: 'To pick a contact', UIBackgroundModes: ['audio'], CrossbindDialogLimit: 3, CrossbindDialog: { isModal: true } };
        expect(check({ ios: { plist, privacy: { userDefaults: ['CA92.1'] } }, macos: { plist } })()).toMatchObject({
            app: { ios: { plist, privacy: { userDefaults: ['CA92.1'] } }, macos: { plist } },
        });
        for (const wrong of [null, [], { key: null }, { key: () => {} }, { '': 'x' }, { key: Number.NaN }, { key: [undefined] }, { key: 'a\u0001b' }, { 'a\u001fb': 'x' }]) {
            expect(check({ ios: { plist: wrong } })).toThrow("crossbind: dialog's app.ios.plist is no object of Info.plist keys, each with text, a number, a boolean, or a list or an object of them.");
        }
        const localizedPlist = { tr: { NSContactsUsageDescription: 'Kişi seçmek için' } };
        expect(check({ ios: { plist, localizedPlist } })()).toMatchObject({ app: { ios: { localizedPlist } } });
        for (const wrong of [null, ['tr'], { tr: 'x' }, { tr: { key: 3 } }]) {
            expect(check({ macos: { localizedPlist: wrong } })).toThrow("crossbind: dialog's app.macos.localizedPlist");
        }
        expect(check({ macos: { privacy: {} } })).toThrow("crossbind: dialog's app.macos takes sources, includes, defines, files, frameworks, entitlements, plist, localizedPlist; privacy is none of them.");
        expect(check({ ios: { privacy: { userDefaults: ['XXXX.1'] } } })).toThrow("crossbind: dialog's app.ios.privacy.userDefaults [\"XXXX.1\"] is no list of Apple's reasons for it");
        expect(check({ ios: { privacy: { clipboard: ['CA92.1'] } } })).toThrow("crossbind: dialog's app.ios.privacy takes fileTimestamp");
    });

    // The sources and resources of the iOS targets the tests below add, in the extension's folder.
    const withTargetFiles = () => {
        const dir = root();
        ['ios/widget/Clock.swift', 'ios/widget/Format.swift', 'ios/share/Share.swift', 'ios/notify/Service.h', 'ios/notify/Service.m', 'ios/content/Content.swift', 'ios/keys/Keys.swift', 'ios/widget/Info.plist'].forEach((file) => {
            fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
            fs.writeFileSync(path.join(dir, file), '');
        });
        fs.mkdirSync(path.join(dir, 'ios', 'widget', 'Assets.xcassets'), { recursive: true });
        return dir;
    };
    const TARGETS = [
        {
            name: 'clock', kind: 'widget', sources: ['ios/widget/Clock.swift', 'ios/widget/Format.swift'], resources: ['ios/widget/Assets.xcassets'],
            displayName: 'Clock', appGroup: true, deploymentTarget: '17.0', privacy: { userDefaults: ['1C8F.1'] }, frameworks: ['WidgetKit'],
            plist: { CrossbindClockStyle: 'digital' }, entitlements: { 'com.apple.developer.weatherkit': true },
        },
        { name: 'share', kind: 'share', sources: ['ios/share/Share.swift'], principalClass: 'ShareViewController', activation: { images: 10, urls: 1, text: true } },
        { name: 'notify', kind: 'notification-service', sources: ['ios/notify/Service.m'], principalClass: 'NotificationService' },
        { name: 'invite', kind: 'notification-content', sources: ['ios/content/Content.swift'], principalClass: 'ContentController', categories: ['invite'] },
        {
            name: 'keys', kind: 'other', sources: ['ios/keys/Keys.swift'], extensionPoint: 'com.apple.keyboard-service', principalClass: 'KeyboardViewController',
            attributes: { IsASCIICapable: true, PrimaryLanguage: 'en-US' },
        },
    ];

    test("adds Apple's app extensions to an iOS app as targets of their own, each with its own sources and what its kind takes", () => {
        const dir = withTargetFiles();
        const extension = checkedExtension({ name: 'dialog', app: { ios: { targets: TARGETS } } }, dir, 'dialog');

        expect(extension.app.ios.targets).toEqual(TARGETS);
        const [clock, ...others] = extensionPart([{ ...extension, root: dir }], 'ios').targets;
        expect(clock).toEqual({ ...TARGETS[0], owner: 'dialog', root: dir });
        expect(others.map(({ name, owner }) => [name, owner])).toEqual([['share', 'dialog'], ['notify', 'dialog'], ['invite', 'dialog'], ['keys', 'dialog']]);
        expect(extensionPart([{ ...extension, root: dir }], 'android').targets).toEqual([]);
    });

    test('refuses an iOS target that is no app extension crossbind makes, naming what is wrong', () => {
        const dir = withTargetFiles();
        const targets = (value) => () => checkedExtension({ name: 'dialog', app: { ios: { targets: value } } }, dir, 'dialog');
        const target = (fields) => targets([{ ...TARGETS[0], ...fields }]);
        const at = "crossbind: dialog's app.ios.targets[0]";

        expect(targets({ clock: {} })).toThrow("crossbind: dialog's app.ios.targets is no list of targets, as [{ name: 'clock', kind: 'widget', sources: ['ios/Clock.swift'] }] is.");
        expect(targets([TARGETS[1], TARGETS[1]])).toThrow("crossbind: dialog's app.ios.targets names two targets share.");
        expect(targets([7])).toThrow(`${at} is no object of a target.`);
        expect(target({ color: 'red' })).toThrow(`${at} takes name, kind, sources, resources, displayName, plist, entitlements, frameworks, privacy, appGroup, deploymentTarget, principalClass, activation, categories, extensionPoint, attributes; color is none of them.`);
        expect(target({ name: 'Clock' })).toThrow(`${at}.name "Clock" is no name of lowercase letters and digits, which dashes may join.`);
        expect(target({ kind: 'watch' })).toThrow(`${at}.kind "watch" is none of widget, share, notification-service, notification-content, other.`);
        expect(target({ sources: [] })).toThrow(`${at} has no sources, which a target compiles alone.`);
        expect(target({ sources: ['ios/widget/Missing.swift'] })).toThrow(`${at}.sources names ios/widget/Missing.swift, which is no file of the extension's.`);
        expect(target({ sources: ['ios/notify/Service.m'] })).toThrow(`${at} is a widget, whose SwiftUI needs a Swift source among its sources.`);
        expect(target({ resources: ['ios/widget/Missing.png'] })).toThrow(`${at}.resources names ios/widget/Missing.png, which is no file or folder of the extension's.`);
        expect(target({ activation: { images: 1 } })).toThrow(`${at}, a widget target, takes no activation.`);
        expect(targets([{ ...TARGETS[1], activation: undefined }])).toThrow(`${at}, a share target, has no activation: what of the share sheet's items it takes, as { images: 10 }.`);
        expect(targets([{ ...TARGETS[1], activation: { everything: true } }])).toThrow(`${at}.activation is no object of attachments, files, images, movies, text, urls, webPages, each a count from 1 and text true, as { images: 10, urls: 1 } is.`);
        expect(targets([{ ...TARGETS[1], activation: {} }])).toThrow(`${at}.activation is no object of attachments`);
        expect(targets([{ ...TARGETS[2], principalClass: undefined }])).toThrow(`${at}, a notification-service target, has no principalClass: the class iOS makes as it starts the target.`);
        expect(targets([{ ...TARGETS[2], principalClass: 'Module.Service' }])).toThrow(`${at}.principalClass "Module.Service" is no class name.`);
        expect(targets([{ ...TARGETS[3], categories: [] }])).toThrow(`${at}.categories is no list of the notification categories the target shows.`);
        expect(targets([{ ...TARGETS[4], extensionPoint: undefined }])).toThrow(`${at}, an other target, has no extensionPoint: the extension point iOS runs it at, as com.apple.keyboard-service.`);
        expect(targets([{ ...TARGETS[4], extensionPoint: 'com.apple.appintents-extension' }])).toThrow(`${at}.extensionPoint com.apple.appintents-extension is ExtensionKit's, whose extensions crossbind makes none of yet.`);
        expect(targets([{ ...TARGETS[2], sources: ['ios/notify/Service.h'] }])).toThrow(`${at} has no sources, which a target compiles alone.`);
        expect(targets([{ ...TARGETS[2], sources: ['ios/notify/Service.m', 'ios/notify/Service.txt'] }])).toThrow(`${at}.sources names ios/notify/Service.txt, which is no C, C++, Objective-C, Objective-C++ or Swift source, nor a header.`);
        expect(target({ resources: ['ios/widget/Info.plist'] })).toThrow(`${at}.resources names ios/widget/Info.plist, a file crossbind writes into the target's bundle.`);
        expect(target({ entitlements: { 'com.apple.security.application-groups': 'group.x' } })).toThrow(`${at}.entitlements.com.apple.security.application-groups is no list, which crossbind joins with the app's.`);
        expect(() => checkedExtension({ name: 'dialog', app: { ios: { entitlements: { 'com.apple.developer.associated-domains': 'applinks:x' } } } }, dir, 'dialog'))
            .toThrow("crossbind: dialog's app.ios.entitlements.com.apple.developer.associated-domains is no list, which crossbind joins with the app's.");
        expect(targets([{ ...TARGETS[4], extensionPoint: 'keyboard' }])).toThrow(`${at}.extensionPoint "keyboard" is no extension point, as com.apple.keyboard-service is.`);
        expect(targets([{ ...TARGETS[1], attributes: { NSExtensionActivationRule: 'TRUEPREDICATE' } }])).toThrow(`${at}.attributes gives NSExtensionActivationRule, which crossbind writes from the target's activation.`);
        expect(targets([{ ...TARGETS[3], attributes: { UNNotificationExtensionCategory: 'other' } }])).toThrow(`${at}.attributes gives UNNotificationExtensionCategory, which crossbind writes from the target's categories.`);
        expect(target({ deploymentTarget: '14.0' })).toThrow(`${at}.deploymentTarget 14.0 is below the app's iOS 15.1, which each of its targets runs on as well.`);
        expect(target({ deploymentTarget: 'latest' })).toThrow(`${at}.deploymentTarget "latest" is no iOS version, as '17.0' is.`);
        expect(target({ appGroup: 'yes' })).toThrow(`${at}.appGroup is no boolean.`);
        expect(target({ displayName: '' })).toThrow(`${at}.displayName is no name the system shows.`);
        expect(target({ plist: { CFBundleIdentifier: 'x' } })).toThrow(`${at}.plist gives CFBundleIdentifier, which crossbind writes for each target.`);
        expect(() => checkedExtension({ name: 'dialog', app: { macos: { targets: TARGETS } } }, dir, 'dialog')).toThrow("crossbind: dialog's app.macos takes sources, includes, defines, files, frameworks, entitlements, plist, localizedPlist; targets is none of them.");
    });

    test("lets an other target give the attributes of its point, as an action's activation rule, and a target headers beside its sources", () => {
        const dir = withTargetFiles();
        const action = { ...TARGETS[4], extensionPoint: 'com.apple.ui-services', attributes: { NSExtensionActivationRule: { NSExtensionActivationSupportsImageWithMaxCount: 1 } } };
        const service = { ...TARGETS[2], sources: ['ios/notify/Service.h', 'ios/notify/Service.m'] };
        expect(checkedExtension({ name: 'dialog', app: { ios: { targets: [action, service] } } }, dir, 'dialog').app.ios.targets).toEqual([action, service]);
    });

    test('stop the build where two name one iOS target, naming both', () => {
        const dir = withTargetFiles();
        const extension = (name) => ({ ...checkedExtension({ name, app: { ios: { targets: [TARGETS[0]] } } }, dir, name), root: dir });
        expect(() => extensionPart([extension('dialog'), extension('weather')], 'ios')).toThrow('crossbind: the extensions dialog and weather both name an iOS target clock.');
    });

    test('gives an Android app the permissions it asks for, a manifest of its own and its resources', () => {
        const android = { permissions: ['android.permission.READ_CONTACTS'], manifest: 'android/AndroidManifest.xml', resources: 'android/res' };
        expect(check({ android })()).toMatchObject({ app: { android } });
        for (const permissions of ['android.permission.CAMERA', ['CAMERA'], ['android.permission.'], [7]]) {
            expect(check({ android: { permissions } })).toThrow("crossbind: dialog's app.android.permissions is no list of Android permissions, each by its full name, as android.permission.READ_CONTACTS.");
        }
        expect(check({ android: { manifest: 'android/res' } })).toThrow("crossbind: dialog's app.android.manifest names android/res, which is no file of the extension's.");
        expect(check({ android: { resources: 'android/AndroidManifest.xml' } })).toThrow("crossbind: dialog's app.android.resources names android/AndroidManifest.xml, which is no folder of the extension's.");
        expect(check({ android: { assets: 'android/res' } })()).toMatchObject({ app: { android: { assets: 'android/res' } } });
        expect(check({ android: { assets: 'android/AndroidManifest.xml' } })).toThrow("crossbind: dialog's app.android.assets names android/AndroidManifest.xml, which is no folder of the extension's.");
    });

    test('asks an Android app for plain http to any address with true or false', () => {
        expect(check({ android: { cleartext: true } })()).toMatchObject({ app: { android: { cleartext: true } } });
        for (const cleartext of ['true', 1, null]) {
            expect(check({ android: { cleartext } })).toThrow("crossbind: dialog's app.android.cleartext is true or false: whether the app may send plain http to any address");
        }
    });

    test('opens an Android app in a window of its size, in dp, where the system shows apps in windows', () => {
        for (const window of [{ width: 1024, height: 640 }, { width: 1024, height: 640, minWidth: 360, minHeight: 640 }]) {
            expect(check({ android: { window } })()).toMatchObject({ app: { android: { window } } });
        }
        for (const window of [1024, null, [], {}, { width: 1024 }, { width: 0, height: 640 }, { width: 10.5, height: 640 }, { width: '1024', height: 640 }, { width: 1024, height: 640, maxWidth: 1600 }, { width: 1024, height: 640, minWidth: 0 }]) {
            expect(check({ android: { window } })).toThrow("crossbind: dialog's app.android.window is no window, as { width: 1024, height: 640, minWidth: 360, minHeight: 500 } is: whole numbers of dp, the least two left out or not.");
        }
        expect(check({ android: { window: { width: 1024, height: 640, minHeight: 641 } } })).toThrow("crossbind: dialog's app.android.window opens smaller than the least it shrinks to: lower minWidth or minHeight.");
    });

    test('names the Android permissions its store takes no app with', () => {
        const prohibitedPermissions = ['android.permission.READ_CONTACTS'];
        expect(check({ android: { prohibitedPermissions } })()).toMatchObject({ app: { android: { prohibitedPermissions } } });
        expect(check({ android: { prohibitedPermissions: ['READ_CONTACTS'] } })).toThrow("crossbind: dialog's app.android.prohibitedPermissions is no list of Android permissions, each by its full name, as android.permission.READ_CONTACTS.");
    });

    test("lists the code of others it carries, with the file of its license's text", () => {
        const vendored = { name: 'tinyexpr', version: '1.0.0', license: 'Zlib', file: 'third_party/LICENSE', source: 'https://github.com/codeplea/tinyexpr' };
        const pinned = { ...vendored, name: 'other', sha256: 'a'.repeat(64) };
        expect(check({ licenses: [vendored, pinned] })()).toMatchObject({ app: { licenses: [vendored, pinned] } });
        expect(check({ licenses: [{ ...vendored, license: '' }] })).toThrow("crossbind: dialog's app.licenses[0] is no code the extension carries: { name, version, license, file }");
        expect(check({ licenses: [{ ...vendored, url: 'x' }] })).toThrow("crossbind: dialog's app.licenses[0] takes name, version, license, file, source, sha256, notes; url is none of them.");
        expect(check({ licenses: [{ ...vendored, file: 'third_party/MISSING' }] })).toThrow("crossbind: dialog's app.licenses[0].file names third_party/MISSING, which is no file of the extension's.");
        expect(check({ licenses: [{ ...vendored, sha256: 'ABC' }] })).toThrow("crossbind: dialog's app.licenses[0].sha256 is no SHA-256, in 64 lowercase hex digits.");
        expect(check({ licenses: vendored })).toThrow("crossbind: dialog's app.licenses is no list of the code of others the extension carries.");
    });

    test('names no path outside its folder', () => {
        for (const file of ['../dialog.cpp', '/etc/dialog.cpp', 'native/../../dialog.cpp']) {
            expect(check({ sources: [file] })).toThrow(`crossbind: dialog's app.sources names ${JSON.stringify(file)}, which is no path inside the extension's folder.`);
        }
        expect(check({ android: { java: '..' } })).toThrow("which is no path inside the extension's folder.");
        expect(check({ android: { java: 'native/dialog.cpp' } })).toThrow("crossbind: dialog's app.android.java names native/dialog.cpp, which is no folder of the extension's.");
    });

    test('links frameworks and libraries by name, and claims entitlements of values Apple takes', () => {
        expect(check({ windows: { libraries: ['-lcomctl32'] } })).toThrow("crossbind: dialog's app.windows.libraries is no list of names.");
        expect(check({ macos: { frameworks: 'AppKit' } })).toThrow("crossbind: dialog's app.macos.frameworks is no list of names.");
        expect(check({ ios: { entitlements: { 'aps-environment': 1 } } }))
            .toThrow("crossbind: dialog's app.ios.entitlements is no object of entitlements, each a boolean, a string or a list of strings.");
        expect(check({ ios: { entitlements: { 'aps-environment': 'development', 'keychain-access-groups': ['$(AppIdentifierPrefix)demo'] } } })).not.toThrow();
    });
});

describe('an extension crossbind.config.js lists', () => {
    const project = () => {
        const base = hostWith({ clipboard: { json: {}, files: ['native/clipboard.cpp'] } });
        return { base, root: path.join(base, 'extensions', 'clipboard') };
    };

    test('is its name, the folder its files are in and what it adds to an app', () => {
        const { base, root } = project();
        const provider = file => withPart(listedExtension({
            contract: 13, name: 'clipboard', root, gives: { 'app:part': { sources: [file] } },
        }, 'extensions[0]', base));
        expect(provider('native/clipboard.cpp').app.sources).toEqual(['native/clipboard.cpp']);
        expect(() => provider('native/missing.cpp'))
            .toThrow("crossbind: clipboard's app.sources names native/missing.cpp, which is no file of the extension's.");
    });

    test("refuses the hooks of crossbind's build, which no build runs, and anything but its name, root, app, options, publisher and installer", () => {
        const { base, root } = project();
        expect(() => listedExtension({ loadConfig: { after: () => {} }, buildWasm: {} }, 'extensions[0]', base)).toThrow(
            'crossbind: extensions[0] has the hooks loadConfig, buildWasm, which crossbind no longer runs: set build flags with compileFlags in crossbind.config.js.',
        );
        expect(() => listedExtension({ contract: 13, name: 'clipboard', root, version: 1 }, 'extensions[0]', base))
            .toThrow('version is none of them.');
        expect(() => listedExtension('clipboard', 'extensions[0]', base))
            .toThrow("crossbind: extensions[0] is no extension, as a package's main export gives one.");
    });

    test('takes options of JSON values alone, which its native code reads back as they are', () => {
        const { base, root } = project();
        const extension = { name: 'clipboard', root, gives: { 'app:part': { sources: ['native/clipboard.cpp'] } } };
        const nested = (levels) => (levels === 0 ? 'deep' : [nested(levels - 1)]);
        expect(listedExtension({ contract: 13, ...extension, options: { limit: 10, kinds: ['text'], none: null } }, 'extensions[0]', base))
            .toEqual({ ...extension, options: { limit: 10, kinds: ['text'], none: null } });
        expect(listedExtension({ contract: 13, ...extension, options: nested(64) }, 'extensions[0]', base).options).toEqual(nested(64));
        const refused = [() => {}, { limit: Number.NaN }, { when: new Date(0) }, [undefined], { limit: undefined }, nested(65), ['\ud800'], { '\udc00': 1 }];
        for (const options of refused) {
            expect(() => listedExtension({ contract: 13, ...extension, options }, 'extensions[0]', base)).toThrow(
                "crossbind: extensions[0]'s options are no JSON value the host reads as it is: plain objects, arrays, strings, finite numbers, booleans and null alone, 64 levels deep at most, without a lone surrogate.",
            );
        }
    });

    test('retired extension fields are rejected', () => {
        const { base, root } = project();
        for (const key of ['fromApp', 'installer', 'reads', 'holds', 'parameters', 'replaces']) {
            expect(() => listedExtension({ contract: 13, name: 'demo', root, [key]: {} }, 'extensions[0]', base))
                .toThrow(key + ' is none of them');
        }
    });

    test("takes a name crossbind keeps where it is crossbind's own package of that name, listed to be set", () => {
        const base = hostWith({ 'page-navigation': {} });
        const root = upath.join(base, 'extensions', 'page-navigation');
        const extension = { contract: 13, name: 'page-navigation', root, gives: { 'app:part': {} } };
        const ownedBy = (name) => fs.writeFileSync(upath.join(root, 'package.json'), JSON.stringify({ name, keywords: ['crossbind-extension'] }));
        ownedBy('@crossbind/extension-page-navigation');
        expect(partsOf([listedExtension(extension, 'extensions[0]', base)])[0].name).toBe('page-navigation');
        ownedBy('@acme/extension-page-navigation');
        expect(() => partsOf([listedExtension(extension, 'extensions[0]', base)])).toThrow('the app reserves page-navigation');
    });

    test("is crossbind's clipboard as its package gives it, its Java and each platform's source its own", async () => {
        const { default: clipboard } = await import('../../../extensions/clipboard/extension.js');
        const listed = withPart(listedExtension(clipboard(), 'extensions[0]', upath.join(import.meta.dirname, '..', '..', '..')));
        const sources = (platform) => extensionPart([listed], platform).sources.map((file) => path.basename(file));
        expect(sources('darwin')).toEqual(['clipboard.cpp', 'darwin.mm']);
        expect(sources('ios')).toEqual(['clipboard.cpp', 'ios.mm']);
        expect(sources('linux')).toEqual(['clipboard.cpp', 'linux.cpp']);
        expect(sources('win32')).toEqual(['clipboard.cpp', 'windows.cpp']);
        expect(sources('android')).toEqual(['clipboard.cpp', 'android.cpp']);
        expect(extensionPart([listed], 'android').java.map(({ className }) => className)).toEqual(['dev.crossbind.extension.clipboard.ClipboardExtension']);
    });

    test('platforms and outputs can replace providers that share a page function name', () => {
        const { base, root } = project();
        for (const fields of [{ name: 'windows', platform: {} }, { name: 'app', outputs: { app: {} } }]) {
            const entry = { contract: 13, root, ...fields };
            expect(listedExtension(entry, 'extensions[0]', base)).toMatchObject(fields);
            expect(() => partsOf([listedExtension({ ...entry, gives: { 'app:part': {} } }, 'extensions[0]', base)])).toThrow(/reserves/);
        }
    });

    test("only app parts are subject to the page name restrictions", () => {
        const { base, root } = project();
        const extension = { contract: 13, root };
        for (const name of ['events', 'app', 'windows', 'crossbind', 'page-custom']) {
            const other = listedExtension({ ...extension, name }, 'extensions[0]', base);
            expect(partsOf([other])).toEqual([]);
            const part = listedExtension({ ...extension, name, gives: { 'app:part': {} } }, 'extensions[0]', base);
            expect(() => partsOf([part])).toThrow(`the app reserves ${name}`);
        }
    });

    test("names its folder by an absolute path, including a package installed outside the project", () => {
        const { base, root } = project();
        for (const folder of [undefined, 'extensions/clipboard', path.join(root, 'native', 'clipboard.cpp'), path.join(base, 'missing')]) {
            expect(() => listedExtension({ contract: 13, name: 'clipboard', root: folder }, 'extensions[0]', base))
                .toThrow('crossbind: extensions[0] has no root, the absolute path of the folder its files are in.');
        }
        const other = path.join(base, 'other');
        expect(listedExtension({ contract: 13, name: 'clipboard', root }, 'extensions[0]', other).root).toBe(root);
    });

    test('is written for an extension contract this crossbind takes, else names what to update', () => {
        const { base, root } = project();
        const extension = { name: 'clipboard', root };
        expect(() => listedExtension(extension, 'extensions[0]', base)).toThrow(
            "crossbind: extensions[0] names no contract, the version of crossbind's extension contract it is written for, as contract: 15 is for this crossbind: update it to a version written for this crossbind.",
        );
        for (const contract of [13, 14, 15]) {
            expect(listedExtension({ ...extension, contract }, 'extensions[0]', base).name).toBe('clipboard');
        }
        expect(() => listedExtension({ ...extension, contract: 16 }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0] is written for crossbind's extension contract 16, newer than this crossbind's 15: update crossbind.");
        // A newer contract may give keys this crossbind does not know, and an app part of a new shape.
        expect(() => listedExtension({ ...extension, contract: 16, hooks: {}, app: { swift: ['a.swift'] } }, 'extensions[0]', base))
            .toThrow("newer than this crossbind's 15: update crossbind.");
        for (const contract of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
            expect(() => listedExtension({ ...extension, contract }, 'extensions[0]', base))
                .toThrow(`crossbind: extensions[0] is written for crossbind's extension contract ${contract}, older than this crossbind's 13 to 15: update it to a version written for this crossbind.`);
        }
        for (const contract of ['11', [], [11, 11], [0], 11.5]) {
            expect(() => listedExtension({ ...extension, contract }, 'extensions[0]', base))
                .toThrow(`crossbind: extensions[0]'s contract ${JSON.stringify(contract)} is no version of crossbind's extension contract, as 15 or [15, 16] is.`);
        }
        // One written for several builds where this crossbind takes one of them.
        expect(listedExtension({ ...extension, contract: [15, 16] }, 'extensions[0]', base).name).toBe('clipboard');
        expect(listedExtension({ ...extension, contract: [12, 13] }, 'extensions[0]', base).name).toBe('clipboard');
        expect(() => listedExtension({ ...extension, contract: [9, 10] }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0] is written for crossbind's extension contract 9 and 10, older than this crossbind's 13 to 15: update it to a version written for this crossbind.");
        expect(() => listedExtension({ ...extension, contract: [16, 17] }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0] is written for crossbind's extension contract 16 and 17, newer than this crossbind's 15: update crossbind.");
        const cleartext = { ...extension, contract: 13, gives: { 'app:part': { android: { cleartext: true } } } };
        expect(withPart(listedExtension(cleartext, 'extensions[0]', base)).app.android.cleartext).toBe(true);
        const headers = { name: 'cpp', root, contract: 13, language: { name: 'cpp', files: ['h'], schemes: [], surface: () => '', link: () => ({}), headers: () => ({ dirs: [], endings: ['h'] }) } };
        expect(listedExtension({ ...headers, contract: 13 }, 'extensions[0]', base).language.headers(null).endings).toEqual(['h']);
        fs.writeFileSync(upath.join(base, 'package.json'), JSON.stringify({ name: '@acme/extension-clipboard', keywords: ['crossbind-extension'] }));
        expect(() => listedExtension(extension, 'extensions[0]', base)).toThrow(': update @acme/extension-clipboard to a version written for this crossbind.');
    });

    test('gives an integration, which adds nothing to an app', () => {
        const { base, root } = project();
        const integration = { calls: ['apply'], claims: () => true, plugin: () => ({}) };
        const listed = listedExtension({ contract: 13, name: 'farm', root, integration }, 'extensions[0]', base);
        expect(listed.integration.calls).toEqual(['apply']);
    });

    test('gives a doctor, a function crossbind doctor calls on the extension', () => {
        const { base, root } = project();
        const extension = {
            contract: 13, name: 'farm', root, doctor() { return [{ ok: this.name }]; },
        };
        const { doctor } = listedExtension(extension, 'extensions[0]', base);
        expect(doctor()).toEqual([{ ok: 'farm' }]);
        expect(() => listedExtension({ ...extension, doctor: [] }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0]'s doctor is no function, which takes an api and gives the lines crossbind doctor shows.");
    });

    test("gives a host, a function that loads the role of the extension that hosts apps, which is none of an app's extensions", async () => {
        const { base, root } = project();
        const extension = {
            contract: 13, name: 'acme-host', root, async host() { return { name: this.name }; },
        };
        const listed = listedExtension(extension, 'extensions[0]', base);
        expect(await listed.host()).toEqual({ name: 'acme-host' });
        expect(() => listedExtension({ ...extension, host: {} }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0]'s host is no function, which loads the role of the extension that hosts apps.");
    });
});

describe("an extension's integration", () => {
    const where = "extensions[0]'s integration";
    const checked = (integration) => checkedExtension({ name: 'farm', integration }, '/farm', 'extensions[0]').integration;

    test('is claims and plugin, with the methods its tool calls first, or wraps and wrap, each keeping it as its this', () => {
        const plugin = { calls: ['apply', 'setup'], claims() { return this.calls.length; }, plugin: () => ({}) };
        const taken = checked(plugin);
        expect(taken.calls).toEqual(['apply', 'setup']);
        expect(taken.claims({ key: 'apply' })).toBe(2);
        expect(Object.keys(checked({ claims: () => true, plugin: () => ({}) }))).toEqual(['calls', 'claims', 'plugin']);
        expect(checked({ claims: () => true, plugin: () => ({}) }).calls).toEqual([]);
        const wrapper = { tag: 'metro', wraps: (config) => 'transformer' in config, wrap() { return this.tag; } };
        expect(() => checked(wrapper)).toThrow(`crossbind: ${where} takes calls, claims, plugin, wraps, wrap, tool, platforms; tag is none of them.`);
        const { tag, ...wrapping } = wrapper;
        expect(Object.keys(checked(wrapping))).toEqual(['wraps', 'wrap']);
        expect(checked({ wraps: () => true, wrap() { return this; } }).wrap()).toHaveProperty('wraps');
    });

    test('a tool owns a project and builds its page, optionally serving it', () => {
        const withTool = tool => checked({ claims: () => true, plugin: () => ({}), tool }).tool;
        const owns = ({ project }) => project === '/p';
        const build = () => ['tool', 'build'];
        const serve = () => ['tool', 'dev'];
        expect(withTool({ owns, build }).owns({ project: '/p' })).toBe(true);
        expect(withTool({ owns, build }).build()).toEqual(build());
        expect(withTool({ owns, build, serve }).serve()).toEqual(serve());
        for (const tool of [null, {}, { owns, command: build }, { owns, build, watch: serve }]) {
            expect(() => withTool(tool)).toThrow('needs owns, build and optionally serve');
        }
        expect(() => withTool({ owns, build, serve: 1 })).toThrow('serve is no function');
    });

    test('stops on a mix of the two pairs, half of one, or a step that is no function', () => {
        const step = () => {};
        expect(() => checked({ claims: step, plugin: step, wraps: step, wrap: step })).toThrow(
            `crossbind: ${where} gives claims and plugin and wraps and wrap: it gives claims and plugin, for a tool with a plugin list, or wraps and wrap, for a tool whose config crossbind() wraps.`,
        );
        expect(() => checked({ claims: step })).toThrow(`crossbind: ${where} gives claims: it gives claims and plugin`);
        expect(() => checked({ wrap: step, plugin: step })).toThrow(`crossbind: ${where} gives plugin and wrap: it gives claims and plugin`);
        expect(() => checked({})).toThrow(`crossbind: ${where} gives none of its steps: it gives claims and plugin`);
        expect(() => checked({ claims: true, plugin: step })).toThrow(`crossbind: ${where}'s claims is no function.`);
        expect(() => checked('vite')).toThrow(`crossbind: ${where} is no object, as { claims, plugin } or { wraps, wrap } is.`);
    });

    test('names each method its tool calls first once, and none beside wraps', () => {
        const step = () => {};
        for (const calls of ['apply', [''], ['apply', 'apply'], [1]]) {
            expect(() => checked({ calls, claims: step, plugin: step }))
                .toThrow(`crossbind: ${where}.calls is no list of the methods its tool calls first, each named once, as ['apply'].`);
        }
        expect(() => checked({ calls: ['apply'], wraps: step, wrap: step }))
            .toThrow(`crossbind: ${where} gives calls, the methods a tool with a plugin list calls first, beside wraps.`);
    });

    test('names each platform its tool bundles for beside its page once', () => {
        const step = () => {};
        expect(checked({ platforms: ['ios', 'android'], wraps: step, wrap: step }).platforms).toEqual(['ios', 'android']);
        expect(checked({ platforms: ['ios'], claims: step, plugin: step }).platforms).toEqual(['ios']);
        for (const platforms of ['ios', [''], ['ios', 'ios'], [1]]) {
            expect(() => checked({ platforms, wraps: step, wrap: step }))
                .toThrow(`crossbind: ${where}.platforms is no list of the platforms its tool bundles for beside its page, each named once, as ['ios', 'android'].`);
        }
    });
});

describe("an extension's package source", () => {
    const check = (dependencies) => dependencies ?? {};
    const install = () => ({ packages: [], lock: null });
    const checked = (packageSource, name = 'vcpkg') => checkedPackageSource({ check, install, ...packageSource }, 'extensions[0].packageSource', name);

    test('gives the folders of its store that never change and its steps, which keep it as their this', () => {
        const source = {
            storeUnits: ['p/*/p', 'b/*/p'],
            check() {
                return this.storeUnits;
            },
            install,
        };
        const result = checkedPackageSource(source, 'extensions[0].packageSource', 'vcpkg');
        expect(result).toEqual({ storeUnits: ['p/*/p', 'b/*/p'], check: expect.any(Function), install: expect.any(Function) });
        expect(result.check()).toEqual(['p/*/p', 'b/*/p']);
        expect(checked({ inputs: () => 'tool 1.0' })).toEqual({ storeUnits: [], check: expect.any(Function), inputs: expect.any(Function), install: expect.any(Function) });
    });

    test('refuses what it does not take, a step that is no function, one without its check or its install, and a store folder that is no path with a *', () => {
        expect(() => checked({ platform: 'linux' })).toThrow('crossbind: extensions[0].packageSource takes storeUnits, check, inputs, install; platform is none of them.');
        expect(() => checked({ inputs: true })).toThrow("crossbind: extensions[0].packageSource's inputs is no function.");
        expect(() => checkedPackageSource({ install }, 'extensions[0].packageSource', 'vcpkg'))
            .toThrow("crossbind: extensions[0].packageSource has no check, the step that takes what the project's graph declares to vcpkg.");
        expect(() => checkedPackageSource({ check }, 'extensions[0].packageSource', 'vcpkg'))
            .toThrow("crossbind: extensions[0].packageSource has no install, the step that installs a target's packages.");
        expect(() => checkedPackageSource('vcpkg', 'extensions[0].packageSource', 'vcpkg')).toThrow('crossbind: extensions[0].packageSource is no object.');
        for (const storeUnits of ['p/*/p', ['p'], ['/p/*'], ['../*'], ['p/**'], ['p//*'], ['.hidden/*'], [1]]) {
            expect(() => checked({ storeUnits })).toThrow("crossbind: extensions[0].packageSource.storeUnits is no list of the folders of its store that never change once written, each a path with a * for a folder's name, as 'p/*/p'.");
        }
    });

    test("takes its extension's name, one word that starts its imports, and none crossbind keeps", () => {
        // A runtime's own import scheme would stop resolving, and Windows has no folder named as a device.
        // A language's import scheme is the project's languages' to keep (languagesOf, listedLanguages.test.js).
        for (const name of ['acme-vcpkg', 'node', 'https', 'build', 'cache', 'keys', 'bun', 'jsr', 'cloudflare', 'aux']) {
            expect(() => checked({}, name)).toThrow(`crossbind: extensions[0].packageSource makes ${name} the name of a package source, which starts its imports, as ${name}:<package>/<header>: one word of lowercase letters and digits, and none of node, file,`);
        }
        expect(checked({}, 'conan').storeUnits).toEqual([]);
    });

    test('is checked with the extension crossbind.config.js lists', () => {
        const base = hostWith({ vcpkg: { json: {} } });
        const root = path.join(base, 'extensions', 'vcpkg');
        const listed = listedExtension({ contract: 13, name: 'vcpkg', root, packageSource: { check, install } }, 'extensions[0]', base);
        expect(listed).toMatchObject({ name: 'vcpkg', root, packageSource: { storeUnits: [] } });
        expect(() => listedExtension({ contract: 13, name: 'vcpkg', root, packageSource: { check } }, 'extensions[0]', base))
            .toThrow("crossbind: extensions[0]'s packageSource has no install");
    });
});

describe("what an app's extensions add on a platform", () => {
    const extensions = () => {
        return checkedParts({
            dialog: DIALOG,
            push: {
                json: {
                    name: 'push',
                    app: {
                        macos: { frameworks: ['UniformTypeIdentifiers', 'UserNotifications'], entitlements: { 'aps-environment': 'development' } },
                        ios: { sources: ['ios.mm'], entitlements: { 'aps-environment': 'development' } },
                        windows: { libraries: ['comctl32', 'runtimeobject'] },
                    },
                },
                files: ['ios.mm'],
            },
        });
    };

    test('is the sources of each, every platform\'s first, by their full paths, and what it links, each once', () => {
        const all = extensions();
        const [dialog] = all;
        const darwin = extensionPart(all, 'darwin');
        expect(darwin.native).toEqual([{ name: 'dialog', options: null, roles: [], given: [] }]);
        expect(darwin.roots).toEqual([dialog.root]);
        expect(darwin.sources).toEqual([path.join(dialog.root, 'native/dialog.cpp'), path.join(dialog.root, 'native/darwin.mm')]);
        expect(darwin.frameworks).toEqual(['UniformTypeIdentifiers', 'UserNotifications']);
        expect(extensionPart(all, 'win32').libraries).toEqual(['comctl32', 'runtimeobject']);
        expect(extensionPart(all, 'ios').native.map(({ name }) => name)).toEqual(['dialog', 'push']);
        expect(extensionPart(all, 'linux').sources).toEqual([path.join(dialog.root, 'native/dialog.cpp')]);
    });

    test("is the files each carries on the platform, every platform's first, by the folder they come from", () => {
        const all = checkedParts({
            models: { json: { name: 'models', app: { files: ['data/'], ios: { files: ['ios.bin'] } } }, files: ['data/', 'ios.bin'] },
            plain: { json: { name: 'plain', app: { sources: ['plain.cpp'] } }, files: ['plain.cpp'] },
        });
        expect(extensionPart(all, 'ios').files).toEqual([{ name: 'models', root: all[0].root, paths: ['data', 'ios.bin'] }]);
        expect(extensionPart(all, 'darwin').files).toEqual([{ name: 'models', root: all[0].root, paths: ['data'] }]);
    });

    test("is whether an Android app's extension asks for plain http to any address", () => {
        const all = checkedParts({
            dev: { json: { contract: 13, name: 'dev', app: { android: { cleartext: true } } } },
            plain: { json: { contract: 13, name: 'plain', app: { android: { cleartext: false } } } },
        });
        expect(extensionPart(all, 'android').cleartext).toBe(true);
        expect(extensionPart(all.slice(1), 'android').cleartext).toBe(false);
        expect(extensions().map((extension) => extensionPart([extension], 'android').cleartext)).toEqual([false, false]);
    });

    test("is an Android app's window, which one extension gives", () => {
        const window = { width: 1024, height: 640 };
        const all = checkedParts({
            headset: { json: { contract: 13, name: 'headset', app: { android: { window } } } },
            tablet: { json: { contract: 13, name: 'tablet', app: { android: { window } } } },
            plain: { json: { contract: 13, name: 'plain', app: {} } },
        });
        expect(extensionPart([all[0], all[2]], 'android').window).toEqual({ owner: 'the extension headset', ...window });
        expect(extensionPart([all[2]], 'android').window).toBe(null);
        expect(() => extensionPart(all, 'android')).toThrow('crossbind: the extensions headset and tablet both give the Android app its window: list one of them in crossbind.config.js.');
    });

    test('is a line for each permission asked for that a store takes no Android app with, naming who asks', () => {
        const all = checkedParts({
            contacts: { json: { contract: 13, name: 'contacts', app: { android: { permissions: ['android.permission.READ_CONTACTS', 'android.permission.CAMERA'] } } } },
            headset: { json: { contract: 13, name: 'headset', app: { android: { prohibitedPermissions: ['android.permission.READ_CONTACTS', 'android.permission.ACCESS_FINE_LOCATION', 'android.permission.SEND_SMS'] } } } },
        });
        const { prohibited, permissionOwners } = extensionPart(all, 'android');
        expect(prohibitedLines(prohibited, [['app({ permissions })', ['android.permission.ACCESS_FINE_LOCATION']], ...permissionOwners])).toEqual([
            'crossbind: app({ permissions }) asks for android.permission.ACCESS_FINE_LOCATION, and the store the extension headset is for takes no app with it.',
            'crossbind: the extension contacts asks for android.permission.READ_CONTACTS, and the store the extension headset is for takes no app with it.',
        ]);
        expect(prohibitedLines([], permissionOwners)).toEqual([]);
    });

    test("is an Android app's Java folders with their classes and an Apple app's entitlements, by their owners", () => {
        const all = extensions();
        expect(extensionPart(all, 'android').java).toEqual([
            { name: 'dialog', dir: path.join(all[0].root, 'android/'), className: 'dev.crossbind.extension.dialog.DialogExtension', roles: [] },
        ]);
        expect(extensionPart(all, 'ios').entitlements).toEqual([['the extension push', { 'aps-environment': 'development' }]]);
        expect(extensionPart(all, 'linux').entitlements).toEqual([]);
    });

    test("is each extension's sources, folders of includes and macros, which the host's CMake project gets of each", () => {
        const all = extensions();
        const [dialog] = all;
        const withMacros = [{ ...dialog, app: { ...dialog.app, includes: ['native'], defines: ['DIALOG_LIMIT=10'], linux: { defines: ['DIALOG_GTK=3'] } } }];
        const { compiled } = extensionPart(withMacros, 'linux');
        expect(compiled).toEqual([{
            name: 'dialog', sources: [path.join(dialog.root, 'native/dialog.cpp')], swift: [], packages: [], includes: [path.join(dialog.root, 'native')], defines: ['DIALOG_LIMIT=10', 'DIALOG_GTK=3'],
        }]);
        expect(extensionCmakeArgs([...compiled, { name: 'page-dialogs', sources: ['/x/a.cpp', '/x/b.mm'], includes: [], defines: [] }])).toEqual([
            '-DCROSSBIND_EXTENSIONS=dialog;page_dialogs',
            `-DCROSSBIND_EXTENSION_dialog_SOURCES=${path.join(dialog.root, 'native/dialog.cpp')}`,
            `-DCROSSBIND_EXTENSION_dialog_INCLUDES=${path.join(dialog.root, 'native')}`,
            '-DCROSSBIND_EXTENSION_dialog_DEFINES=DIALOG_LIMIT=10;DIALOG_GTK=3',
            '-DCROSSBIND_EXTENSION_page_dialogs_SOURCES=/x/a.cpp;/x/b.mm',
            '-DCROSSBIND_EXTENSION_page_dialogs_INCLUDES=',
            '-DCROSSBIND_EXTENSION_page_dialogs_DEFINES=',
        ]);
        expect(extensionCmakeArgs([])).toEqual(['-DCROSSBIND_EXTENSIONS=']);
    });

    test('compiles into an archive through a file of its own name for each source, which it includes', () => {
        const dir = upath.join(upath.normalize(hostWith({})), 'archive');

        const shell = archiveSources('shell', ['/x/shell/native/ios.mm', '/x/shell/native/more/ios.mm'], dir);
        const dialogs = archiveSources('page-dialogs', ['/x/page-dialogs/native/ios.mm'], dir);

        expect(shell).toEqual([`${dir}/shell.0.ios.mm`, `${dir}/shell.1.ios.mm`]);
        expect(dialogs).toEqual([`${dir}/page-dialogs.0.ios.mm`]);
        expect(fs.readFileSync(`${dir}/shell.1.ios.mm`, 'utf8')).toBe('#include "/x/shell/native/more/ios.mm"\n');
    });

    test("compiles an Apple part's Swift apart from the sources whose C++ holds the extension's entry", () => {
        const [dialog] = extensions();
        const withSwift = (macos) => [{ ...dialog, app: { ...dialog.app, macos } }];
        const [compiled] = extensionPart(withSwift({ sources: ['native/darwin.mm', 'native/store.swift'] }), 'darwin').compiled;
        expect(compiled.sources).toEqual([path.join(dialog.root, 'native/dialog.cpp'), path.join(dialog.root, 'native/darwin.mm')]);
        expect(compiled.swift).toEqual([path.join(dialog.root, 'native/store.swift')]);
        const swiftAlone = [{ ...dialog, app: { macos: { sources: ['native/store.swift'] } } }];
        expect(() => extensionPart(swiftAlone, 'darwin'))
            .toThrow('crossbind: the extension dialog has Swift alone on macos, whose entry, crossbind_extension_dialog, a C++ or Objective-C++ source of its own defines.');
    });

    test("unpacks a Linux part's pinned Ubuntu packages for its sources, and gives the app's package what they need", () => {
        const [dialog] = extensions();
        const zstd = ['amd64 libzstd-dev_1.4.8+dfsg-3build1_amd64.deb 971297916405f1f184ec0ee5f18734b448a80b45813fe40ff2e00b77609689e7'];
        const withPackages = [{ ...dialog, app: { ...dialog.app, linux: { packages: zstd, depends: ['libzstd1'] } } }];
        expect(extensionPart(withPackages, 'linux').compiled[0].packages).toEqual(zstd);
        expect(extensionPart(withPackages, 'darwin').compiled[0].packages).toEqual([]);
        expect(linuxDepends([...withPackages, { ...dialog, name: 'other', app: { linux: { depends: ['libzstd1', 'libsecret-1-0 (>= 0.20.5) | libsecret-1-1'] } } }]))
            .toEqual(['libzstd1', 'libsecret-1-0 (>= 0.20.5) | libsecret-1-1']);
    });

    test("is each Android part's Maven libraries, with the verification metadata of their files, which the app's Gradle project takes", () => {
        const [dialog] = extensions();
        const android = { ...dialog.app.android, maven: ['javax.inject:javax.inject:1'], verification: 'android/verification-metadata.xml' };
        expect(extensionPart([{ ...dialog, app: { ...dialog.app, android } }], 'android').maven).toEqual([
            { name: 'dialog', coordinates: ['javax.inject:javax.inject:1'], verification: path.join(dialog.root, 'android/verification-metadata.xml') },
        ]);
        expect(extensionPart([dialog], 'android').maven).toEqual([]);
    });

    test('stops at two extensions of one name', () => {
        const all = extensions();
        expect(() => extensionPart([...all, all[0]], 'linux')).toThrow('crossbind: the app has two extensions named dialog.');
    });
});

describe('entitlements', () => {
    test('merge, one value each, in the order they are claimed', () => {
        expect(mergedEntitlements([
            ['app({ permissions })', { 'com.apple.security.device.camera': true }],
            ['the extension push', { 'aps-environment': 'production', 'com.apple.security.device.camera': true }],
        ])).toEqual({ 'com.apple.security.device.camera': true, 'aps-environment': 'production' });
        expect(mergedEntitlements([])).toEqual({});
    });

    test('stop the build where two owners give one different values, naming both', () => {
        expect(() => mergedEntitlements([
            ['the extension push', { 'aps-environment': 'production' }],
            ['the extension debug', { 'aps-environment': 'development' }],
        ])).toThrow('crossbind: the extension push and the extension debug give the entitlement aps-environment different values.');
    });

    test("join two owners' lists, as of the domains each serves", () => {
        expect(mergedEntitlements([
            ['the extension links', { 'com.apple.developer.associated-domains': ['applinks:example.com'] }],
            ['the extension auth', { 'com.apple.developer.associated-domains': ['webcredentials:example.com', 'applinks:example.com'] }],
        ])).toEqual({ 'com.apple.developer.associated-domains': ['applinks:example.com', 'webcredentials:example.com'] });
    });
});

describe("an Apple app's Info.plist and an iOS app's privacy reasons", () => {
    test("take each extension's keys, lists joined, and a key crossbind writes alone where its value is the same", () => {
        const base = { CFBundleIdentifier: 'com.example.demo', NSCameraUsageDescription: 'To scan' };
        expect(mergedPlist(base, [
            ['the extension audio', { UIBackgroundModes: ['audio'], NSCameraUsageDescription: 'To scan' }],
            ['the extension fetch', { UIBackgroundModes: ['fetch', 'audio'], NSContactsUsageDescription: 'To pick' }],
        ])).toEqual({ ...base, UIBackgroundModes: ['audio', 'fetch'], NSContactsUsageDescription: 'To pick' });
        expect(() => mergedPlist(base, [['the extension scan', { NSCameraUsageDescription: 'To read codes' }]]))
            .toThrow("crossbind: the extension scan gives the Info.plist key NSCameraUsageDescription, which crossbind writes from the app's config.");
        expect(() => mergedPlist(base, [['the extension a', { LSUIElement: true }], ['the extension b', { LSUIElement: false }]]))
            .toThrow('crossbind: the extension a and the extension b give the Info.plist key LSUIElement different values.');
        expect(mergedPlist(base, [])).toEqual(base);
    });

    test("join each category's reasons, app({ privacy })'s first", () => {
        expect(mergedPrivacy({ fileTimestamp: ['C617.1'] }, [['the extension store', { userDefaults: ['CA92.1'], fileTimestamp: ['C617.1', '3B52.1'] }]]))
            .toEqual({ fileTimestamp: ['C617.1', '3B52.1'], userDefaults: ['CA92.1'] });
    });

    test("are an extension's on the platform it gives them for, with an Android app's permissions, manifests and resources", () => {
        const share = {
            name: 'share',
            root: '/ext/share',
            app: {
                ios: { plist: { NSContactsUsageDescription: 'To pick' }, privacy: { userDefaults: ['CA92.1'] } },
                android: { permissions: ['android.permission.READ_CONTACTS'], manifest: 'android/AndroidManifest.xml', resources: 'android/res', assets: 'android/assets' },
            },
        };
        const ios = extensionPart([share], 'ios');
        expect([ios.plist, ios.privacy, ios.permissions]).toEqual([
            [['the extension share', { NSContactsUsageDescription: 'To pick' }]], [['the extension share', { userDefaults: ['CA92.1'] }]], [],
        ]);
        const android = extensionPart([share], 'android');
        expect(android).toMatchObject({
            plist: [],
            permissions: ['android.permission.READ_CONTACTS'],
            manifests: [{ name: 'share', file: path.join('/ext/share', 'android/AndroidManifest.xml') }],
            resources: [{ name: 'share', dir: path.join('/ext/share', 'android/res') }],
            assets: [{ name: 'share', dir: expect.stringMatching(/^[\\/]ext[\\/]share[\\/]android[\\/]assets$/) }],
        });
    });
});

describe("the host's registration of its extensions", () => {
    const HEAD = `// crossbind writes this file from the app's extensions: the entry of each one with native code, which starts it with
// its options, the roles of the host's it holds and those it gave an app's extension, and the owner of each of the
// app's URL schemes, file types, their MIME types, links, user activity types and quick actions, the extension that
// gets them.
#include "crossbind/extension.h"
`;
    const NO_OWNERS = `std::vector<std::pair<std::string, std::string>> urlSchemes() {
    return {};
}

std::vector<std::pair<std::string, std::string>> fileTypes() {
    return {};
}

std::vector<std::pair<std::string, std::string>> fileMimeTypes() {
    return {};
}

std::vector<std::pair<std::string, std::string>> appLinks() {
    return {};
}

std::vector<std::pair<std::string, std::string>> userActivityTypes() {
    return {};
}

std::vector<std::pair<std::string, std::string>> shortcutItemTypes() {
    return {};
}`;

    test('starts each extension with native code through its entry, with its options', () => {
        expect(registrationSource([{ name: 'dialog', options: null, roles: ['dialog'] }, { name: 'secure-storage', options: { openPath: ['logs'] }, roles: [] }], [])).toBe(`${HEAD}
void crossbind_extension_dialog(crossbind::Registry &registry);
void crossbind_extension_secure_storage(crossbind::Registry &registry);

namespace crossbind::app {

void startExtension(const char *name, const char *options, void (*entry)(Registry &), std::vector<std::string> roles,
    std::vector<std::string> given);

void extensionEntries() {
    startExtension("dialog", nullptr, crossbind_extension_dialog, {"dialog"}, {});
    startExtension("secure-storage", R"crossbind_json({"openPath":["logs"]})crossbind_json", crossbind_extension_secure_storage, {}, {});
}

${NO_OWNERS}

}  // namespace crossbind::app
`);
        expect(() => registrationSource([{ name: 'odd', options: { text: ')crossbind_json' } }], []))
            .toThrow('crossbind: the extension odd\'s options hold )crossbind_json", which ends the text the host reads them from.');
    });

    test("names each URL scheme's owner: the extension that declared it, or the holder of the links' role for those of app({ urlSchemes })", () => {
        const native = [{ name: 'links', options: null, roles: ['links'] }, { name: 'oauth', options: null, roles: [], given: [] }];
        const source = registrationSource(native, [{ scheme: 'myapp', extension: null }, { scheme: 'myapp.oauth', extension: 'oauth' }]);
        expect(source).toContain('    return {{"myapp", "links"}, {"myapp.oauth", "oauth"}};\n');
        const replaced = registrationSource([{ name: 'acme-links', options: null, roles: ['links'] }], [{ scheme: 'myapp', extension: null }]);
        expect(replaced).toContain('    return {{"myapp", "acme-links"}};\n');
        expect(replaced).toContain('    startExtension("acme-links", nullptr, crossbind_extension_acme_links, {"links"}, {});\n');
        // The host's own that gave a role keeps its others, and leaves the functions and hooks of the one it gave.
        const menu = registrationSource([{ name: 'menu', options: null, roles: ['menu', 'notification'], given: ['tray'] }], []);
        expect(menu).toContain('    startExtension("menu", nullptr, crossbind_extension_menu, {"menu", "notification"}, {"tray"});\n');
    });

    test("names the owner of each file type's extension and each link: the extension that declared it, or the host's files or links", () => {
        const native = [{ name: 'files', options: null }, { name: 'links', options: null }, { name: 'maps', options: null }];
        const source = registrationSource(native, [], [
            { name: 'GeoJSON', extensions: ['geojson', 'geo'], extension: null }, { name: 'KML', extensions: ['kml'], extension: 'maps' },
        ], [{ link: 'example.com', extension: null }, { link: 'example.com/map', extension: 'maps' }]);
        expect(source).toContain('fileTypes() {\n    return {{"geojson", "files"}, {"geo", "files"}, {"kml", "maps"}};\n');
        expect(source).toContain('appLinks() {\n    return {{"example.com", "links"}, {"example.com/map", "maps"}};\n');
        expect(() => registrationSource([{ name: 'links', options: null }], [], [{ name: 'KML', extensions: ['kml'], extension: 'maps' }]))
            .toThrow('crossbind: the extension maps gets the files .kml, but has no native code on this platform.');
        expect(() => registrationSource([], [], [], [{ link: 'example.com', extension: null }]))
            .toThrow('crossbind: the extension links gets the links of example.com, but has no native code on this platform.');
    });

    test("names each user activity type's owner, the extension that declared it, as activities({ types }) does the app's own", () => {
        const native = [{ name: 'activities', options: null }, { name: 'notes', options: null }];
        const source = registrationSource(native, [], [], [], [{ type: 'com.example.app.edit', extension: 'activities' }, { type: 'com.example.notes.open', extension: 'notes' }]);
        expect(source).toContain('userActivityTypes() {\n    return {{"com.example.app.edit", "activities"}, {"com.example.notes.open", "notes"}};\n');
        expect(() => registrationSource([], [], [], [], [{ type: 'com.example.app.edit', extension: 'activities' }]))
            .toThrow('crossbind: the extension activities gets the user activities com.example.app.edit, but has no native code on this platform.');
    });

    test("names each quick action's owner, the extension that declared it, as shortcuts({ items }) does the app's own", () => {
        const native = [{ name: 'shortcuts', options: null }, { name: 'scanner', options: null }];
        const source = registrationSource(native, [], [], [], [], [{ type: 'new-note', extension: 'shortcuts' }, { type: 'scan', extension: 'scanner' }]);
        expect(source).toContain('shortcutItemTypes() {\n    return {{"new-note", "shortcuts"}, {"scan", "scanner"}};\n');
        expect(() => registrationSource([], [], [], [], [], [{ type: 'scan', extension: 'scanner' }]))
            .toThrow('crossbind: the extension scanner gets the quick action scan, but has no native code on this platform.');
    });

    test("names the owner of each MIME type one owner's types alone list, which names an Android file's before its name", () => {
        const native = [{ name: 'files', options: null }, { name: 'maps', options: null }];
        const source = registrationSource(native, [], [
            { name: 'GeoJSON', extensions: ['geojson'], mimeTypes: ['application/geo+json', 'application/json'], extension: null },
            { name: 'Map JSON', extensions: ['mapjson'], mimeTypes: ['application/geo+json'], extension: null },
            { name: 'KML', extensions: ['kml'], mimeTypes: ['application/vnd.google-earth.kml+xml', 'application/json'], extension: 'maps' },
        ]);
        expect(source).toContain('fileMimeTypes() {\n    return {{"application/geo+json", "files"}, {"application/vnd.google-earth.kml+xml", "maps"}};\n');
    });

    test('refuses a scheme whose owner has no native code to get its links', () => {
        expect(() => registrationSource([{ name: 'dialog', options: null }], [{ scheme: 'myapp.oauth', extension: 'oauth' }]))
            .toThrow('crossbind: the extension oauth gets the links of myapp.oauth, but has no native code on this platform.');
        expect(() => registrationSource([{ name: 'dialog', options: null }], [{ scheme: 'myapp', extension: null }]))
            .toThrow('crossbind: the extension links gets the links of myapp, but has no native code on this platform.');
    });

    test('starts nothing without them', () => {
        expect(registrationSource([], [])).toBe(`${HEAD}
namespace crossbind::app {

void startExtension(const char *name, const char *options, void (*entry)(Registry &), std::vector<std::string> roles,
    std::vector<std::string> given);

void extensionEntries() {
}

${NO_OWNERS}

}  // namespace crossbind::app
`);
    });
});
