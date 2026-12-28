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

// The /extensions/ page and each extension's page in Chinese (Taiwan), by its path; a page is here once all of it is.
export const mobile = mobileCatalog({
    'secure-storage': '安全儲存 · Keychain, Android Keystore',
    'biometrics': '生物辨識驗證',
    'firebase-app-check': 'Firebase App Check · 應用程式驗證',
    'google-ump': 'Google UMP · 廣告同意',
    'in-app-review': '應用程式內商店評分要求',
    'local-notifications': '本機通知和排程提醒',
    'haptics': '觸覺回饋',
    'share': '系統分享選單',
    'adapty': 'Adapty · 付費牆與訂閱',
    'applovin-max': 'AppLovin MAX · 插頁式廣告',
    'branch': 'Branch · 推薦連結',
    'clerk': 'Clerk · 登入與使用者帳戶',
    'intercom': 'Intercom · 客戶支援',
    'livekit': 'LiveKit · 音訊和視訊聊天室',
    'mapbox': 'Mapbox · 互動式地圖',
    'meta': 'Meta · 應用程式事件',
    'revenuecat-ui': 'RevenueCat UI · 付費牆與客戶中心',
    'supabase': 'Supabase · 身分驗證、資料庫與即時資料',
    'posthog': 'PostHog · 產品分析',
    'mixpanel': 'Mixpanel · 事件分析',
    'amplitude': 'Amplitude · 產品分析',
    'adjust': 'Adjust · 廣告活動歸因',
    'firebase-firestore': 'Cloud Firestore · 文件儲存',
    'firebase-storage': 'Cloud Storage for Firebase · 檔案儲存',
    'firebase-functions': 'Cloud Functions for Firebase · 可呼叫函式',
    'firebase-performance': 'Firebase Performance · 自訂追蹤記錄',
    'revenuecat': 'RevenueCat · 訂閱與 App 內購買',
    'firebase': 'Firebase · 預設應用程式設定',
    'firebase-auth': 'Firebase Auth · 電子郵件登入與匿名登入',
    'firebase-messaging': 'Firebase Cloud Messaging · 通知權限、權杖與主題',
    'firebase-analytics': 'Firebase Analytics · 事件與使用者識別碼',
    'firebase-crashlytics': 'Firebase Crashlytics · 當機報告與非致命錯誤',
    'firebase-remote-config': 'Firebase Remote Config · 遠端設定',
    'sentry': 'Sentry · 錯誤回報',
    'onesignal': 'OneSignal · 推播通知',
    'google-sign-in': 'Google Sign-In · 使用 Google 帳戶登入',
    'admob': 'AdMob · 插頁式廣告',
    'stripe': 'Stripe · 使用 PaymentSheet 付款',
    'superwall': 'Superwall · 付費牆顯示位置',
    'appsflyer': 'AppsFlyer · 廣告活動歸因與事件',
    'apple-sign-in': 'Sign in with Apple · 使用 Apple 帳號登入',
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
