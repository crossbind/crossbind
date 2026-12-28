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

// The /extensions/ page and each extension's page in Korean, by its path; a page is here once all of it is.
export const mobile = mobileCatalog({
    'secure-storage': '보안 저장소 · Keychain, Android Keystore',
    'biometrics': '생체 인증',
    'firebase-app-check': 'Firebase App Check · 앱 확인',
    'google-ump': 'Google UMP · 광고 동의',
    'in-app-review': '앱 내 스토어 평가 요청',
    'local-notifications': '로컬 알림 및 예약된 미리 알림',
    'haptics': '햅틱 피드백',
    'share': '시스템 공유 메뉴',
    'adapty': 'Adapty · 페이월 및 구독',
    'applovin-max': 'AppLovin MAX · 전면 광고',
    'branch': 'Branch · 추천 링크',
    'clerk': 'Clerk · 로그인 및 사용자 계정',
    'intercom': 'Intercom · 고객 지원',
    'livekit': 'LiveKit · 음성 및 영상 채팅방',
    'mapbox': 'Mapbox · 대화형 지도',
    'meta': 'Meta · 앱 이벤트',
    'revenuecat-ui': 'RevenueCat UI · 페이월 및 고객 센터',
    'supabase': 'Supabase · 인증, 데이터베이스 및 실시간 업데이트',
    'posthog': 'PostHog · 제품 분석',
    'mixpanel': 'Mixpanel · 이벤트 분석',
    'amplitude': 'Amplitude · 제품 분석',
    'adjust': 'Adjust · 캠페인 기여 분석',
    'firebase-firestore': 'Cloud Firestore · 문서 저장소',
    'firebase-storage': 'Cloud Storage for Firebase · 파일 저장소',
    'firebase-functions': 'Cloud Functions for Firebase · 호출 가능 함수',
    'firebase-performance': 'Firebase Performance · 맞춤 트레이스',
    'revenuecat': 'RevenueCat · 구독 및 인앱 구매',
    'firebase': 'Firebase · 기본 앱 구성',
    'firebase-auth': 'Firebase Auth · 이메일 및 익명 로그인',
    'firebase-messaging': 'Firebase Cloud Messaging · 알림 권한, 토큰 및 주제',
    'firebase-analytics': 'Firebase Analytics · 이벤트 및 사용자 ID',
    'firebase-crashlytics': 'Firebase Crashlytics · 비정상 종료 보고서 및 심각하지 않은 오류',
    'firebase-remote-config': 'Firebase Remote Config · 원격 구성',
    'sentry': 'Sentry · 오류 보고',
    'onesignal': 'OneSignal · 푸시 알림',
    'google-sign-in': 'Google Sign-In · Google 계정으로 로그인',
    'admob': 'AdMob · 전면 광고',
    'stripe': 'Stripe · PaymentSheet 결제',
    'superwall': 'Superwall · 페이월 위치',
    'appsflyer': 'AppsFlyer · 캠페인 기여 분석 및 이벤트',
    'apple-sign-in': 'Sign in with Apple · Apple 계정으로 로그인',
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
