import { mobileCatalog } from '../../../extensions/mobile.js';
import list from './list.js';
import activities from './activities.js';
import androidTv from './android-tv.js';
import app from './app.js';
import appStore from './app-store.js';
import back from './back.js';
import cargo from './cargo.js';
import clipboard from './clipboard.js';
import nativeUI from './native-ui.js';
import cocos from './cocos.js';
import conan from './conan.js';
import cpp from './cpp.js';
import deb from './deb.js';
import defold from './defold.js';
import dialog from './dialog.js';
import dmg from './dmg.js';
import esbuild from './esbuild.js';
import fastly from './fastly.js';
import figma from './figma.js';
import files from './files.js';
import freebsd from './freebsd.js';
import github from './github.js';
import godot from './godot.js';
import openxr from './openxr.js';
import googlePlay from './google-play.js';
import harmonyos from './harmonyos.js';
import instance from './instance.js';
import lambda from './lambda.js';
import language from './language.js';
import links from './links.js';
import menu from './menu.js';
import metro from './metro.js';
import metaHorizonStore from './meta-horizon-store.js';
import microsoftStore from './microsoft-store.js';
import msix from './msix.js';
import next from './next.js';
import nsis from './nsis.js';
import obsidian from './obsidian.js';
import pageDialogs from './page-dialogs.js';
import pageDownloads from './page-downloads.js';
import pageDrops from './page-drops.js';
import pageFeel from './page-feel.js';
import pageFiles from './page-files.js';
import pageLocation from './page-location.js';
import pageNavigation from './page-navigation.js';
import pagePermissions from './page-permissions.js';
import power from './power.js';
import quickjs from './quickjs.js';
import raspberryPi from './raspberry-pi.js';
import quest from './quest.js';
import reactNative from './react-native.js';
import rollup from './rollup.js';
import rsbuild from './rsbuild.js';
import rust from './rust.js';
import shell from './shell.js';
import shortcuts from './shortcuts.js';
import snap from './snap.js';
import snapStore from './snap-store.js';
import steamDeck from './steam-deck.js';
import tarGz from './tar-gz.js';
import tv from './tv.js';
import tvos from './tvos.js';
import unity from './unity.js';
import unreal from './unreal.js';
import uxp from './uxp.js';
import updater from './updater.js';
import vercel from './vercel.js';
import visionos from './visionos.js';
import vite from './vite.js';
import vscode from './vscode.js';
import watchos from './watchos.js';
import wearOs from './wear-os.js';
import webExtension from './web-extension.js';
import webpack from './webpack.js';
import zip from './zip.js';

// The /extensions/ page and each extension's page in Chinese (China), by its path; a page is here once all of it is.
export const mobile = mobileCatalog({
    'secure-storage': '安全存储 · Keychain, Android Keystore',
    'biometrics': '生物识别验证',
    'firebase-app-check': 'Firebase App Check · 应用验证',
    'google-ump': 'Google UMP · 广告同意',
    'in-app-review': '应用内商店评分请求',
    'local-notifications': '本地通知和定时提醒',
    'haptics': '触觉反馈',
    'share': '系统分享菜单',
    'adapty': 'Adapty · 付费墙和订阅',
    'applovin-max': 'AppLovin MAX · 插页式广告',
    'branch': 'Branch · 推荐链接',
    'clerk': 'Clerk · 登录和用户账户',
    'intercom': 'Intercom · 客户支持',
    'livekit': 'LiveKit · 音视频房间',
    'mapbox': 'Mapbox · 交互式地图',
    'meta': 'Meta · 应用事件',
    'revenuecat-ui': 'RevenueCat UI · 付费墙和客户中心',
    'supabase': 'Supabase · 身份验证、数据库和实时数据',
    'posthog': 'PostHog · 产品分析',
    'mixpanel': 'Mixpanel · 事件分析',
    'amplitude': 'Amplitude · 产品分析',
    'adjust': 'Adjust · 广告系列归因',
    'firebase-firestore': 'Cloud Firestore · 文档存储',
    'firebase-storage': 'Cloud Storage for Firebase · 文件存储',
    'firebase-functions': 'Cloud Functions for Firebase · 可调用函数',
    'firebase-performance': 'Firebase Performance · 自定义跟踪记录',
    'revenuecat': 'RevenueCat · 订阅和应用内购买',
    'firebase': 'Firebase · 默认应用配置',
    'firebase-auth': 'Firebase Auth · 电子邮件登录和匿名登录',
    'firebase-messaging': 'Firebase Cloud Messaging · 通知权限、令牌和主题',
    'firebase-analytics': 'Firebase Analytics · 事件和用户标识符',
    'firebase-crashlytics': 'Firebase Crashlytics · 崩溃报告和非致命错误',
    'firebase-remote-config': 'Firebase Remote Config · 远程配置',
    'sentry': 'Sentry · 错误报告',
    'onesignal': 'OneSignal · 推送通知',
    'google-sign-in': 'Google Sign-In · 使用 Google 账号登录',
    'admob': 'AdMob · 插页式广告',
    'stripe': 'Stripe · 使用 PaymentSheet 付款',
    'superwall': 'Superwall · 付费墙展示位置',
    'appsflyer': 'AppsFlyer · 广告系列归因和事件',
    'apple-sign-in': 'Sign in with Apple · 使用 Apple 账户登录',
}, clipboard);

export default {
    '/extensions/': { ...list, ...mobile.list },
    ...mobile.pages,
    '/extensions/activities/': activities,
    '/extensions/android-tv/': androidTv,
    '/extensions/app/': app,
    '/extensions/app-store/': appStore,
    '/extensions/back/': back,
    '/extensions/cargo/': cargo,
    '/extensions/clipboard/': clipboard,
    '/extensions/native-ui/': nativeUI,
    '/extensions/cocos/': cocos,
    '/extensions/conan/': conan,
    '/extensions/cpp/': cpp,
    '/extensions/deb/': deb,
    '/extensions/defold/': defold,
    '/extensions/dialog/': dialog,
    '/extensions/dmg/': dmg,
    '/extensions/esbuild/': esbuild,
    '/extensions/fastly/': fastly,
    '/extensions/figma/': figma,
    '/extensions/files/': files,
    '/extensions/freebsd/': freebsd,
    '/extensions/github/': github,
    '/extensions/godot/': godot,
    '/extensions/openxr/': openxr,
    '/extensions/google-play/': googlePlay,
    '/extensions/harmonyos/': harmonyos,
    '/extensions/instance/': instance,
    '/extensions/lambda/': lambda,
    '/extensions/language/': language,
    '/extensions/links/': links,
    '/extensions/menu/': menu,
    '/extensions/metro/': metro,
    '/extensions/meta-horizon-store/': metaHorizonStore,
    '/extensions/microsoft-store/': microsoftStore,
    '/extensions/msix/': msix,
    '/extensions/next/': next,
    '/extensions/nsis/': nsis,
    '/extensions/obsidian/': obsidian,
    '/extensions/page-dialogs/': pageDialogs,
    '/extensions/page-downloads/': pageDownloads,
    '/extensions/page-drops/': pageDrops,
    '/extensions/page-feel/': pageFeel,
    '/extensions/page-files/': pageFiles,
    '/extensions/page-location/': pageLocation,
    '/extensions/page-navigation/': pageNavigation,
    '/extensions/page-permissions/': pagePermissions,
    '/extensions/power/': power,
    '/extensions/quickjs/': quickjs,
    '/extensions/raspberry-pi/': raspberryPi,
    '/extensions/quest/': quest,
    '/extensions/react-native/': reactNative,
    '/extensions/rollup/': rollup,
    '/extensions/rsbuild/': rsbuild,
    '/extensions/rust/': rust,
    '/extensions/shell/': shell,
    '/extensions/shortcuts/': shortcuts,
    '/extensions/snap/': snap,
    '/extensions/snap-store/': snapStore,
    '/extensions/steam-deck/': steamDeck,
    '/extensions/tar-gz/': tarGz,
    '/extensions/tv/': tv,
    '/extensions/tvos/': tvos,
    '/extensions/unity/': unity,
    '/extensions/unreal/': unreal,
    '/extensions/uxp/': uxp,
    '/extensions/updater/': updater,
    '/extensions/vercel/': vercel,
    '/extensions/visionos/': visionos,
    '/extensions/vite/': vite,
    '/extensions/vscode/': vscode,
    '/extensions/watchos/': watchos,
    '/extensions/wear-os/': wearOs,
    '/extensions/web-extension/': webExtension,
    '/extensions/webpack/': webpack,
    '/extensions/zip/': zip,
};
