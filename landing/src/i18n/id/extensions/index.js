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

// The /extensions/ page and each extension's page in Indonesian, by its path; a page is here once all of it is.
export const mobile = mobileCatalog({
    'secure-storage': 'Penyimpanan aman · Keychain, Android Keystore',
    'biometrics': 'Autentikasi biometrik',
    'firebase-app-check': 'Firebase App Check · Verifikasi aplikasi',
    'google-ump': 'Google UMP · Persetujuan iklan',
    'in-app-review': 'Permintaan ulasan di toko aplikasi',
    'local-notifications': 'Notifikasi lokal dan pengingat terjadwal',
    'haptics': 'Umpan balik haptik',
    'share': 'Menu berbagi sistem',
    'adapty': 'Adapty · Layar langganan dan paket berlangganan',
    'applovin-max': 'AppLovin MAX · Iklan interstisial',
    'branch': 'Branch · Tautan rujukan',
    'clerk': 'Clerk · Masuk dan akun pengguna',
    'intercom': 'Intercom · Dukungan pelanggan',
    'livekit': 'LiveKit · Ruang audio dan video',
    'mapbox': 'Mapbox · Peta interaktif',
    'meta': 'Meta · Peristiwa aplikasi',
    'revenuecat-ui': 'RevenueCat UI · Layar langganan dan pusat pelanggan',
    'supabase': 'Supabase · Autentikasi, basis data, dan data waktu nyata',
    'posthog': 'PostHog · Analisis produk',
    'mixpanel': 'Mixpanel · Analisis peristiwa',
    'amplitude': 'Amplitude · Analisis produk',
    'adjust': 'Adjust · Atribusi kampanye',
    'firebase-firestore': 'Cloud Firestore · Penyimpanan dokumen',
    'firebase-storage': 'Cloud Storage for Firebase · Penyimpanan berkas',
    'firebase-functions': 'Cloud Functions for Firebase · Fungsi yang dapat dipanggil',
    'firebase-performance': 'Firebase Performance · Trace kustom',
    'revenuecat': 'RevenueCat · Langganan dan pembelian dalam aplikasi',
    'firebase': 'Firebase · Konfigurasi aplikasi default',
    'firebase-auth': 'Firebase Auth · Login dengan email dan anonim',
    'firebase-messaging': 'Firebase Cloud Messaging · Izin notifikasi, token, dan topik',
    'firebase-analytics': 'Firebase Analytics · Peristiwa dan ID pengguna',
    'firebase-crashlytics': 'Firebase Crashlytics · Laporan kerusakan dan kesalahan nonfatal',
    'firebase-remote-config': 'Firebase Remote Config · Konfigurasi jarak jauh',
    'sentry': 'Sentry · Pelaporan kesalahan',
    'onesignal': 'OneSignal · Notifikasi push',
    'google-sign-in': 'Google Sign-In · Login dengan Google',
    'admob': 'AdMob · Iklan interstisial',
    'stripe': 'Stripe · Pembayaran dengan PaymentSheet',
    'superwall': 'Superwall · Penempatan paywall',
    'appsflyer': 'AppsFlyer · Atribusi kampanye dan peristiwa',
    'apple-sign-in': 'Sign in with Apple · Login dengan Apple',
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
