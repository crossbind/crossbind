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

// The /extensions/ page and each extension's page in Russian, by its path; a page is here once all of it is.
export const mobile = mobileCatalog({
    'secure-storage': 'Защищённое хранилище · Keychain, Android Keystore',
    'biometrics': 'Биометрическая аутентификация',
    'firebase-app-check': 'Firebase App Check · Проверка приложения',
    'google-ump': 'Google UMP · Согласие на рекламу',
    'in-app-review': 'Запрос оценки в магазине',
    'local-notifications': 'Локальные уведомления и напоминания по расписанию',
    'haptics': 'Тактильный отклик',
    'share': 'Системное меню «Поделиться»',
    'adapty': 'Adapty · Экраны подписки и подписки',
    'applovin-max': 'AppLovin MAX · Межстраничная реклама',
    'branch': 'Branch · Реферальные ссылки',
    'clerk': 'Clerk · Вход и учётные записи',
    'intercom': 'Intercom · Поддержка клиентов',
    'livekit': 'LiveKit · Аудио- и видеокомнаты',
    'mapbox': 'Mapbox · Интерактивные карты',
    'meta': 'Meta · События приложения',
    'revenuecat-ui': 'RevenueCat UI · Экраны подписки и центр поддержки клиентов',
    'supabase': 'Supabase · Аутентификация, база данных и обновления в реальном времени',
    'posthog': 'PostHog · Продуктовая аналитика',
    'mixpanel': 'Mixpanel · Анализ событий',
    'amplitude': 'Amplitude · Продуктовая аналитика',
    'adjust': 'Adjust · Атрибуция кампаний',
    'firebase-firestore': 'Cloud Firestore · Хранение документов',
    'firebase-storage': 'Cloud Storage for Firebase · Хранение файлов',
    'firebase-functions': 'Cloud Functions for Firebase · Вызываемые функции',
    'firebase-performance': 'Firebase Performance · Пользовательские трассировки',
    'revenuecat': 'RevenueCat · Подписки и покупки в приложении',
    'firebase': 'Firebase · Настройка приложения по умолчанию',
    'firebase-auth': 'Firebase Auth · Вход по почте и анонимный вход',
    'firebase-messaging': 'Firebase Cloud Messaging · Разрешения на уведомления, токены и темы',
    'firebase-analytics': 'Firebase Analytics · События и идентификаторы пользователей',
    'firebase-crashlytics': 'Firebase Crashlytics · Отчёты о сбоях и некритические ошибки',
    'firebase-remote-config': 'Firebase Remote Config · Удалённая настройка',
    'sentry': 'Sentry · Отчёты об ошибках',
    'onesignal': 'OneSignal · Пуш-уведомления',
    'google-sign-in': 'Google Sign-In · Вход через Google',
    'admob': 'AdMob · Межстраничная реклама',
    'stripe': 'Stripe · Оплата через PaymentSheet',
    'superwall': 'Superwall · Размещение экранов подписки',
    'appsflyer': 'AppsFlyer · Атрибуция кампаний и события',
    'apple-sign-in': 'Sign in with Apple · Вход через Apple',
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
