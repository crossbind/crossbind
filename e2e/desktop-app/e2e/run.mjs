import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir, networkInterfaces, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from '../crossbind.config.mjs';
import {
    AGAIN_FILE, FIRST_ARGS, FIRST_FILES, LAUNCH_ARGS, LAUNCH_URL, NOTIFICATION, OPENED_FILE, PHONE_FILES, PHONE_LINKS, PHONE_URL, PROBE_SCHEME,
    PROBE_URLS, REACH_PORT, TRASHED_FILE, TRAY,
} from './launch.mjs';
import { UPDATE_PORT, signUpdate } from './updates.mjs';
import { answerFetch, answerPage } from './endpoint.mjs';
import { deviceLog } from '../../app-projects/e2e/device-log.mjs';
// The app's settings, as its app({ … }) gives them.
const appSettings = config.extensions.find(({ name }) => name === 'app').options;

// Opens the app `pnpm build` made, whose page runs the conformance suite and logs its summary last, and closes it
// once the summary is in, or a desktop app once it has opened anew, as its page asks then. With
// CROSSBIND_APP_PLATFORM=ios the app is an Xcode project, built and opened in the Simulator,
// and with android a Gradle project, built and opened on the attached device. With --installed a desktop app opens
// from where its installer put it: from its disk image on macOS, and on Linux and Windows from where its Debian package
// or setup program, which the runner ran first, installed it. With --msix a Windows app opens through the alias of the
// MSIX package the runner installed.
const RUN_TIMEOUT_MS = 300000;
// Shared conformance list: pass must equal run (backreference); skips are explicit lines.
const CONFORMANCE = /^CONFORMANCE (\d+)\/\1\b.*$/m;
// A whole line: the run ends the app once it reads it.
const FINISHED = /^(CONFORMANCE .*|CONFORMANCE ERR: .*)\r?\n/m;
const LAUNCH_AGAIN = /^LAUNCH AGAIN$/m;
const OPEN_LINK = /^OPEN LINK$/m;
const FILL_SCREEN = /^FILL SCREEN$/m;
const FILL_WINDOW = /^FILL SERVED WINDOW$/m;
const CLICK_TRAY = /^CLICK TRAY$/m;
const REOPEN_APP = /^REOPEN APP$/m;
const OPEN_FILE = /^OPEN FILE$/m;
const END_SESSION = /^END SESSION$/m;
const NO_NOTIFICATION_AREA = /^NO NOTIFICATION AREA: .*\r?\n/m;
const TRAY_HOST_READY = /^TRAY HOST READY$/m;
const TRAY_HOST_FAIL = /^TRAY HOST FAIL: (.*)$/m;
const TRAY_HOST_REMOVED = 'TRAY HOST REMOVED';
// What src/web-features.js reports, which the run shows whatever the suite's result.
const PAGE_GETS = /^PAGE GETS .*$/gm;
const WEBSOCKET_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
// Below the page's wait for the launch or the link, so a launch that stays or an adb that hangs says so.
const ASKED_TIMEOUT_MS = 20000;
// PowerShell compiles a script's C# in a process of its own, which ran past 20 s on a busy windows-11-arm runner while
// the app ran: the window's answer to the end of its user's session, below the page's wait for it.
const END_SESSION_TIMEOUT_MS = 50000;
// How long PowerShell's first compile may take, before the app opens.
const WARM_TIMEOUT_MS = 120000;
// WebView2's DevTools, through which the run does on Windows what only a user's click could.
const DEVTOOLS_PORT = 9223;
// How long a window takes to fill the screen once the page asks.
const SETTLE_MS = 1000;
// How long the page's button waits for DevTools' click, which comes at once.
const CLICK_TIMEOUT_MS = 5000;
// How long an app takes to quit and open anew after app.relaunch(), and for its output to arrive after its exit.
const RELAUNCH_TIMEOUT_MS = 30000;
const RELAUNCH_POLL_MS = 500;
const EXIT_SETTLE_MS = 1000;
// What src/main.js says once the updater of an app from its MSIX package refused it, which a run of the app's folder
// never hears.
const PACKAGED = 'crossbind e2e: the app runs from its MSIX package';
// Tells the window the scale of its screen went up by half, as Windows does when its user changes it, reads where the
// window is, and goes back. Anything that fails stops the script, and a window that takes 5 s to answer fails.
const SCALE_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Screen {
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr SendMessageTimeout(IntPtr window, uint message, IntPtr w, ref Rect l, uint flags, uint timeout, out IntPtr result);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr window, out Rect rect);
    [DllImport("user32.dll")] static extern IntPtr MonitorFromWindow(IntPtr window, uint flags);
    [DllImport("user32.dll")] static extern bool GetMonitorInfo(IntPtr monitor, ref MonitorInfo info);
    [DllImport("user32.dll")] static extern uint GetDpiForWindow(IntPtr window);
    public struct Rect { public int Left, Top, Right, Bottom; }
    [StructLayout(LayoutKind.Sequential)] public struct MonitorInfo { public int Size; public Rect Monitor; public Rect Work; public uint Flags; }
    // WM_DPICHANGED carries the place Windows suggests for the window, which webview leaves aside, and which Windows
    // copies into the window's process: the window's own place.
    static void Scale(IntPtr window, int dpi) {
        Rect suggested;
        IntPtr result;
        if (!GetWindowRect(window, out suggested)) throw new Exception("where the window is cannot be read");
        if (SendMessageTimeout(window, 0x02E0, (IntPtr)(dpi * 65536 + dpi), ref suggested, 2, 5000, out result) == IntPtr.Zero) throw new Exception("the window did not take the new scale: error " + Marshal.GetLastWin32Error());
    }
    public static string Check(IntPtr window) {
        int dpi = (int)GetDpiForWindow(window);
        if (dpi == 0) throw new Exception("the window has no scale");
        Scale(window, dpi * 3 / 2);
        Rect rect;
        MonitorInfo info = new MonitorInfo();
        info.Size = Marshal.SizeOf(info);
        if (!GetWindowRect(window, out rect) || !GetMonitorInfo(MonitorFromWindow(window, 2), ref info)) throw new Exception("where the window is cannot be read");
        Scale(window, dpi);
        Rect m = info.Monitor;
        if (rect.Left == m.Left && rect.Top == m.Top && rect.Right == m.Right && rect.Bottom == m.Bottom) return "covered";
        return string.Format("is at {0},{1},{2},{3}, not the screen's {4},{5},{6},{7}", rect.Left, rect.Top, rect.Right, rect.Bottom, m.Left, m.Top, m.Right, m.Bottom);
    }
}
'@
[Screen]::Check((Get-Process -Id APP_PID).MainWindowHandle)
`;
// Prints whether the window has its title, and where it is.
const FRAME_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Frame {
    [DllImport("user32.dll")] static extern IntPtr GetWindowLongPtrW(IntPtr window, int index);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr window, out Rect rect);
    public struct Rect { public int Left, Top, Right, Bottom; }
    const int STYLE = -16;
    const long CAPTION = 0x00C00000;
    public static string Read(IntPtr window) {
        Rect rect;
        if (!GetWindowRect(window, out rect)) throw new Exception("where the window is cannot be read");
        bool isTitled = (GetWindowLongPtrW(window, STYLE).ToInt64() & CAPTION) == CAPTION;
        return string.Format("{0} at {1},{2},{3},{4}", isTitled ? "titled" : "untitled", rect.Left, rect.Top, rect.Right, rect.Bottom);
    }
}
'@
[Frame]::Read((Get-Process -Id APP_PID).MainWindowHandle)
`;
// Tells the window the system goes to sleep, then that it woke, as Windows does with WM_POWERBROADCAST's PBT_APMSUSPEND
// and PBT_APMRESUMEAUTOMATIC. A window that takes 5 s to answer fails.
const SLEEP_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Power {
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr SendMessageTimeout(IntPtr window, uint message, IntPtr w, IntPtr l, uint flags, uint timeout, out IntPtr result);
    public static void Sleep(IntPtr window) {
        foreach (int kind in new[] { 4, 18 }) {
            IntPtr result;
            if (SendMessageTimeout(window, 0x0218, (IntPtr)kind, IntPtr.Zero, 2, 5000, out result) == IntPtr.Zero) throw new Exception("the window did not take WM_POWERBROADCAST: error " + Marshal.GetLastWin32Error());
        }
    }
}
'@
[Power]::Sleep((Get-Process -Id APP_PID).MainWindowHandle)
`;
// Brings the app's window to the front, with ACTION Click, as its user would, and prints which window was in front:
// while another is, Escape closes what a user's Escape closes, as the Start menu that the windows-11-arm runners open at
// sign-in; then each window over the app's middle minimized, as the console of a prompt; then a click on a part of the
// app's window that no other window covers, which Windows answers by bringing the window to the front, as no call of a
// process in the back can.
const FOREGROUND_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Text;
using System.Threading;
using System.Runtime.InteropServices;
public static class Foreground {
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int length);
    [DllImport("user32.dll")] static extern bool GetClientRect(IntPtr window, out Rect rect);
    [DllImport("user32.dll")] static extern bool ClientToScreen(IntPtr window, ref Point point);
    [DllImport("user32.dll")] static extern IntPtr WindowFromPoint(Point point);
    [DllImport("user32.dll")] static extern IntPtr GetAncestor(IntPtr window, uint flags);
    [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] static extern void mouse_event(uint flags, int x, int y, uint data, UIntPtr extra);
    [DllImport("user32.dll")] static extern void keybd_event(byte key, byte scan, uint flags, UIntPtr extra);
    [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr window, int command);
    public struct Rect { public int Left, Top, Right, Bottom; }
    public struct Point { public int X, Y; }
    const uint ROOT = 2;
    const uint LEFT_DOWN = 0x0002;
    const uint LEFT_UP = 0x0004;
    const byte ESCAPE = 0x1B;
    const uint KEY_UP = 0x0002;
    const int ESCAPES = 2;
    const int MINIMIZE = 6;
    const int MINIMIZES = 3;
    const int WAIT_MS = 2000;
    const int POLL_MS = 100;
    // Where the run may click, as fractions of the app's page: its middle, then its edges, which the Start menu leaves.
    static readonly double[] ACROSS = { 0.5, 0.04, 0.96, 0.5, 0.5 };
    static readonly double[] DOWN = { 0.5, 0.5, 0.5, 0.04, 0.96 };
    static string Describe(IntPtr window) {
        uint process;
        GetWindowThreadProcessId(window, out process);
        StringBuilder text = new StringBuilder(256);
        GetWindowText(window, text, text.Capacity);
        return string.Format("the window of process {0}, '{1}'", process, text);
    }
    static Point Spot(IntPtr app, Rect client, int index) {
        Point spot = new Point { X = (int)(client.Right * ACROSS[index]), Y = (int)(client.Bottom * DOWN[index]) };
        ClientToScreen(app, ref spot);
        return spot;
    }
    static IntPtr Over(Point spot) {
        return GetAncestor(WindowFromPoint(spot), ROOT);
    }
    static void AwaitFront(IntPtr app) {
        for (int waited = 0; GetForegroundWindow() != app && waited < WAIT_MS; waited += POLL_MS) Thread.Sleep(POLL_MS);
    }
    public static string Click(IntPtr app) {
        IntPtr front = GetForegroundWindow();
        string was = front == app ? "the app's window" : front == IntPtr.Zero ? "no window" : Describe(front);
        int escapes = 0;
        for (; GetForegroundWindow() != app && escapes < ESCAPES; escapes += 1) {
            keybd_event(ESCAPE, 0, 0, UIntPtr.Zero);
            keybd_event(ESCAPE, 0, KEY_UP, UIntPtr.Zero);
            Thread.Sleep(WAIT_MS / 4);
        }
        Rect client;
        if (!GetClientRect(app, out client)) throw new Exception("where the app's window is cannot be read");
        string minimized = "";
        for (int tries = 0; tries < MINIMIZES; tries += 1) {
            IntPtr over = Over(Spot(app, client, 0));
            if (over == app || over == IntPtr.Zero) break;
            minimized += Describe(over) + ", ";
            ShowWindowAsync(over, MINIMIZE);
            Thread.Sleep(WAIT_MS / 4);
        }
        string done = string.Format("{0} Escape and minimized {1}", escapes, minimized.Length > 0 ? minimized.TrimEnd(' ', ',') : "nothing");
        IntPtr under = IntPtr.Zero;
        for (int i = 0; i < ACROSS.Length; i += 1) {
            Point spot = Spot(app, client, i);
            under = Over(spot);
            if (under != app) continue;
            SetCursorPos(spot.X, spot.Y);
            mouse_event(LEFT_DOWN, 0, 0, 0, UIntPtr.Zero);
            mouse_event(LEFT_UP, 0, 0, 0, UIntPtr.Zero);
            AwaitFront(app);
            return string.Format("{0} was in front; after {1}, the app's window {2} at a click at {3},{4}", was, done, GetForegroundWindow() == app ? "came to the front" : "did not come to the front", spot.X, spot.Y);
        }
        return string.Format("{0} was in front; after {1}, {2} covers the app's window, which the run did not click", was, done, under == IntPtr.Zero ? "no window" : Describe(under));
    }
}
'@
[Foreground]::ACTION((Get-Process -Id APP_PID).MainWindowHandle)
`;
// Asks the window whether its user's session may end, as Windows does with WM_QUERYENDSESSION as its user signs out,
// and prints its answer, 0 for no. A window that takes 5 s to answer fails.
const END_SESSION_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Session {
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr SendMessageTimeout(IntPtr window, uint message, IntPtr w, IntPtr l, uint flags, uint timeout, out IntPtr result);
    public static long Ask(IntPtr window) {
        IntPtr result;
        if (SendMessageTimeout(window, 0x0011, IntPtr.Zero, IntPtr.Zero, 2, 5000, out result) == IntPtr.Zero) throw new Exception("the window did not take WM_QUERYENDSESSION: error " + Marshal.GetLastWin32Error());
        return result.ToInt64();
    }
}
'@
[Session]::Ask((Get-Process -Id APP_PID).MainWindowHandle)
`;
// Clicks the tray's icon, an item of its menu and the notification, with the messages Windows sends the window of a tray
// icon of NOTIFYICON_VERSION_4: the one the menu extension registers as crossbind.menu.tray, with what happened beside
// the icon's id, 1. WM_CONTEXTMENU opens the menu, whose loop takes the keys posted to it: Down to each item up to the
// one clicked, and Return. A window that takes 5 s to answer fails.
const TRAY_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Threading;
public static class Tray {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string type, string title);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
    [DllImport("user32.dll", SetLastError = true)] static extern bool PostMessage(IntPtr window, uint message, IntPtr w, IntPtr l);
    [DllImport("user32.dll", SetLastError = true)] static extern IntPtr SendMessageTimeout(IntPtr window, uint message, IntPtr w, IntPtr l, uint flags, uint timeout, out IntPtr result);
    [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern uint RegisterWindowMessage(string name);
    static readonly uint TRAY = RegisterWindowMessage("crossbind.menu.tray");
    static IntPtr Find(string type, int app, bool isShown) {
        IntPtr window = IntPtr.Zero;
        while ((window = FindWindowEx(IntPtr.Zero, window, type, null)) != IntPtr.Zero) {
            uint process;
            GetWindowThreadProcessId(window, out process);
            if (process == app && (!isShown || IsWindowVisible(window))) return window;
        }
        return IntPtr.Zero;
    }
    static void Tell(IntPtr tray, int what) {
        IntPtr result;
        if (SendMessageTimeout(tray, TRAY, IntPtr.Zero, (IntPtr)(0x10000 | what), 2, 5000, out result) == IntPtr.Zero) throw new Exception("the tray's window did not answer: error " + Marshal.GetLastWin32Error());
    }
    public static void Click(int app, int downs) {
        if (TRAY == 0) throw new Exception("the tray's message is not registered: error " + Marshal.GetLastWin32Error());
        IntPtr tray = Find("crossbind_tray", app, false);
        if (tray == IntPtr.Zero) throw new Exception("the app has no tray window");
        Tell(tray, 0x400);
        if (!PostMessage(tray, TRAY, (IntPtr)(200 * 65536 + 200), (IntPtr)(0x10000 | 0x7B))) throw new Exception("the tray's menu was not asked for: error " + Marshal.GetLastWin32Error());
        IntPtr menu = IntPtr.Zero;
        for (int i = 0; i < 50 && menu == IntPtr.Zero; i += 1) {
            Thread.Sleep(100);
            menu = Find("#32768", app, true);
        }
        if (menu == IntPtr.Zero) throw new Exception("the tray's menu did not open");
        for (int i = 0; i < downs; i += 1) PostMessage(menu, 0x0100, (IntPtr)0x28, IntPtr.Zero);
        PostMessage(menu, 0x0100, (IntPtr)0x0D, IntPtr.Zero);
        Tell(tray, 0x405);
    }
}
'@
[Tray]::Click(APP_PID, DOWNS)
`;
// Whether Windows takes a tray icon at all in the run's session: it adds one of its own, Windows' application icon on a
// window of the Static class, and takes it away.
const ICON_PROBE_SCRIPT = `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Probe {
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    struct NotifyIconData {
        public int Size;
        public IntPtr Window;
        public int Id;
        public int Flags;
        public int CallbackMessage;
        public IntPtr Icon;
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 128)] public string Tip;
        public int State;
        public int StateMask;
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 256)] public string Info;
        public int Version;
        [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 64)] public string InfoTitle;
        public int InfoFlags;
        public Guid Item;
        public IntPtr BalloonIcon;
    }
    [DllImport("shell32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern bool Shell_NotifyIcon(int message, ref NotifyIconData data);
    [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern IntPtr CreateWindowEx(int exStyle, string type, string title, uint style, int x, int y, int width, int height, IntPtr parent, IntPtr menu, IntPtr instance, IntPtr parameter);
    [DllImport("user32.dll")] static extern IntPtr LoadIcon(IntPtr instance, IntPtr name);
    [DllImport("user32.dll")] static extern bool DestroyWindow(IntPtr window);
    public static string Add() {
        IntPtr window = CreateWindowEx(0, "Static", "", 0x80000000, 0, 0, 0, 0, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero);
        if (window == IntPtr.Zero) throw new Exception("the probe's window cannot be made: error " + Marshal.GetLastWin32Error());
        NotifyIconData data = new NotifyIconData { Window = window, Id = 1, Flags = 2, Icon = LoadIcon(IntPtr.Zero, (IntPtr)32512), Tip = "", Info = "", InfoTitle = "" };
        data.Size = Marshal.SizeOf(data);
        bool isAdded = Shell_NotifyIcon(0, ref data);
        string answer = isAdded ? "added" : "refused with error " + Marshal.GetLastWin32Error();
        if (isAdded) Shell_NotifyIcon(2, ref data);
        DestroyWindow(window);
        return answer;
    }
}
'@
[Probe]::Add()
`;

const root = resolve(import.meta.dirname, '..');
const { name } = config.general;
// The app's id: app({ id })'s default, which the e2e app keeps.
const id = `dev.crossbind.${name}`;
const platform = process.env.CROSSBIND_APP_PLATFORM;
const env = { CROSSBIND_APP_CONSOLE: '1' };
if (process.platform === 'win32' && !platform) env.WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS = `--remote-debugging-port=${DEVTOOLS_PORT}`;
const address = networkAddress();
if (address) env.CROSSBIND_E2E_NETWORK_ADDRESS = address;

function missing(file) {
    console.error(`FAIL: ${file} is missing - run \`pnpm build\` first.`);
    process.exit(1);
}

// The start of a 256 × 256 PNG, the largest image of a Windows app's icon.
const PNG_256 = Buffer.from('89504e470d0a1a0a0000000d494844520000010000000100', 'hex');

const has = (file, part) => existsSync(file) && (!part || readFileSync(file).includes(part));
// What reg query prints of the default of a key of the Windows user's classes.
const classOf = (key) => spawnSync('reg', ['query', `HKCU\\Software\\Classes\\${key}`, '/ve'], { encoding: 'utf8' }).stdout ?? '';

// The probe's app extension of each kind, which iOS runs at its extension point, those of the App Group sharing it with
// the app.
const APP_EXTENSIONS = {
    'probe-widget': { point: 'com.apple.widgetkit-extension', isGrouped: true },
    'probe-share': { point: 'com.apple.share-services', isGrouped: true },
    'probe-service': { point: 'com.apple.usernotifications.service' },
    'probe-content': { point: 'com.apple.usernotifications.content-extension' },
    'probe-keys': { point: 'com.apple.keyboard-service' },
};
const APP_GROUP = `group.${id}`;

// The build wrote each of the probe's app extensions as a target of the iOS app's Xcode project, those of the App Group
// with it in their entitlements, as the app has.
function checkAppExtensions() {
    if (platform !== 'ios') return;
    const project = `${root}/dist/${name}-ios`;
    const wrong = Object.entries(APP_EXTENSIONS).filter(([target, { point, isGrouped }]) => !has(`${project}/targets/${target}/Info.plist`, `<string>${point}</string>`)
        || (isGrouped && !has(`${project}/targets/${target}/${target}.entitlements`, `<string>${APP_GROUP}</string>`)));
    if (wrong.length > 0 || !has(`${project}/${name}.entitlements`, `<string>${APP_GROUP}</string>`)) {
        console.error(`FAIL: the iOS project lacks the probe's app extensions ${wrong.map(([target]) => target).join(', ') || 'none'}, or the app its App Group ${APP_GROUP}.`);
        process.exit(1);
    }
}

// The app Xcode built carries each of them in its PlugIns, of the app's id, version and build, and the Simulator of
// the device it went to registered each as it installed the app.
function installedProblem(built, device) {
    const read = (file, key) => spawnSync('plutil', ['-extract', key, 'raw', '-o', '-', file], { encoding: 'utf8' }).stdout.trim();
    const versions = ['CFBundleShortVersionString', 'CFBundleVersion'].map((key) => read(`${built}/Info.plist`, key));
    const wrong = Object.keys(APP_EXTENSIONS).filter((target) => {
        const info = `${built}/PlugIns/${target}.appex/Info.plist`;
        const registered = spawnSync('xcrun', ['simctl', 'spawn', device, 'pluginkit', '-m', '-A', '-i', `${id}.${target}`], { encoding: 'utf8' }).stdout ?? '';
        return !existsSync(info) || read(info, 'CFBundleIdentifier') !== `${id}.${target}`
            || ['CFBundleShortVersionString', 'CFBundleVersion'].some((key, at) => read(info, key) !== versions[at]) || !registered.includes(`${id}.${target}`);
    });
    return wrong.length > 0 ? `the app iOS installed has not the probe's app extensions ${wrong.join(', ')} in its PlugIns, of its id and versions, as iOS registers them` : undefined;
}

// The App Group's folder holds what the probe wrote there, as the Simulator keeps it beside the app.
function groupProblem(device) {
    const folder = spawnSync('xcrun', ['simctl', 'get_app_container', device, id, APP_GROUP], { encoding: 'utf8' }).stdout?.trim();
    return folder && has(`${folder}/probe.txt`, 'probe') ? undefined : `the App Group ${APP_GROUP} holds no probe.txt the probe wrote, in ${folder || 'no folder'}`;
}

// The build gave the app the icon app({ icon }) names.
function checkIcon() {
    const app = `${root}/dist/${name}`;
    const checks = {
        ios: () => has(`${app}-ios/Assets.xcassets/AppIcon.appiconset/icon.png`),
        android: () => has(`${app}-android/app/src/main/res/mipmap-anydpi/ic_launcher.xml`),
        darwin: () => has(`${app}.app/Contents/Resources/icon.icns`) && has(`${app}.app/Contents/Info.plist`, '<key>CFBundleIconFile</key>'),
        linux: () => has(`${app}-linux-${process.arch}/resources/icon.png`),
        win32: () => has(`${app}-win32-${process.arch}/${name}.exe`, PNG_256),
    };
    // A platform the runner does not open is left to open() to refuse.
    const check = checks[platform ?? process.platform];
    if (check && !check()) {
        console.error(`FAIL: the ${platform ?? process.platform} app has no icon from app({ icon }).`);
        process.exit(1);
    }
}

// The build declared app({ urlSchemes }) and the probe's scheme where macOS and iOS read them from the app, and a Linux app's
// Debian package in its desktop entry; an Android app is opened with a link of each, and the Windows setup program's
// registrations are checked where it runs.
function checkUrlSchemes() {
    const schemes = [appSettings.urlSchemes[0], PROBE_SCHEME];
    const declared = {
        darwin: [`${root}/dist/${name}.app/Contents/Info.plist`, (scheme) => `<string>${scheme}</string>`],
        ios: [`${root}/dist/${name}-ios/Info.plist`, (scheme) => `<string>${scheme}</string>`],
        linux: process.argv.includes('--installed') ? [`/usr/share/applications/${name}.desktop`, (scheme) => `x-scheme-handler/${scheme};`] : null,
    }[platform ?? process.platform];
    if (declared && !schemes.every((scheme) => has(declared[0], declared[1](scheme)))) {
        console.error(`FAIL: the ${platform ?? process.platform} app does not declare the schemes ${schemes.join(' and ')}.`);
        process.exit(1);
    }
}

// The build declared app({ fileTypes }) and the probe's where macOS and iOS read them from the app, with an iOS app's domains
// of app({ links }) in its entitlements, and a Linux app's Debian package in its desktop entry and its MIME package; an
// Android app is opened on a file and a link of each, and a desktop app launched with files.
function checkFileTypes() {
    const app = `${root}/dist/${name}`;
    const endings = ['cbe2e', 'cbprobe'];
    const checks = {
        darwin: () => endings.every((ending) => has(`${app}.app/Contents/Info.plist`, `<string>${ending}</string>`)),
        ios: () => endings.every((ending) => has(`${app}-ios/Info.plist`, `<string>${ending}</string>`))
            && has(`${app}-ios/Info.plist`, '<key>LSSupportsOpeningDocumentsInPlace</key>') && has(`${app}-ios/${name}.entitlements`, '<string>applinks:example.com</string>'),
        linux: () => !process.argv.includes('--installed') || (has(`/usr/share/applications/${name}.desktop`, 'application/x-crossbind-e2e;')
            && has(`/usr/share/mime/packages/${name}.xml`, '<glob pattern="*.cbprobe"/>')),
        // The setup program's class of the app's id and each extension opens the app, and is the extension's default.
        win32: () => !process.argv.includes('--installed') || endings.every((ending) => classOf(`${id}.${ending}\\shell\\open\\command`).includes(`${name}.exe`)
            && classOf(`.${ending}`).includes(`${id}.${ending}`)),
    };
    const check = checks[platform ?? process.platform];
    if (check && !check()) {
        console.error(`FAIL: the ${platform ?? process.platform} app does not declare the file types ${endings.join(' and ')} where its system reads them.`);
        process.exit(1);
    }
}

// The build gave the app app({ copyright }) and app({ category }) where the system shows them: a macOS app's Info.plist, a
// Windows executable's details and, once its Debian package installed it, a Linux app's menu entry.
function checkMetadata() {
    const app = `${root}/dist/${name}`;
    const checks = {
        darwin: () => has(`${app}.app/Contents/Info.plist`, '<key>NSHumanReadableCopyright</key>')
            && has(`${app}.app/Contents/Info.plist`, `<string>public.app-category.${appSettings.category}</string>`),
        linux: () => !process.argv.includes('--installed') || has(`/usr/share/applications/${name}.desktop`, 'Categories=Development;'),
        win32: () => has(`${app}-win32-${process.arch}/${name}.exe`, Buffer.from(appSettings.copyright, 'utf16le')),
    };
    const check = checks[platform ?? process.platform];
    if (check && !check()) {
        console.error(`FAIL: the ${platform ?? process.platform} app does not carry app({ copyright }) and app({ category }) where the system shows them.`);
        process.exit(1);
    }
}

// The build ran every installer of the platform, crossbind's and the probe's, which writes a note of what crossbind
// gave it beside the app.
// An installed Linux app's package depends on the package of the library the probe links beyond crossbind's sysroot.
function checkDepends() {
    if (process.platform !== 'linux' || platform || !process.argv.includes('--installed')) return;
    const depends = spawnSync('dpkg-query', ['-W', '-f', '${Depends}', name], { encoding: 'utf8' }).stdout ?? '';
    if (!depends.split(', ').includes('libzstd1')) {
        console.error(`FAIL: the installed app's package depends on ${JSON.stringify(depends)}, without the probe's libzstd1.`);
        process.exit(1);
    }
}

function checkInstallers() {
    const app = `${root}/dist/${name}`;
    const note = { darwin: `${app}.app.probe.json`, linux: `${app}-linux-${process.arch}.probe.json`, win32: `${app}-win32-${process.arch}.probe.json` }[platform ?? process.platform];
    if (!note) return;
    const made = existsSync(note) ? JSON.parse(readFileSync(note, 'utf8')) : null;
    if (made?.name !== (appSettings.name ?? name) || made?.arch !== process.arch) {
        console.error(`FAIL: the probe's installer made no note of the ${platform ?? process.platform} app at ${note}: ${JSON.stringify(made)}.`);
        process.exit(1);
    }
}

// Whether the macOS app runs in the App Sandbox, as app({ macos: { sandbox } }) builds it: its signature claims it.
function isSandboxed() {
    if (platform || process.platform !== 'darwin') return false;
    const claims = execFileSync('codesign', ['-d', '--entitlements', '-', '--xml', `${root}/dist/${name}.app`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    return claims.includes('com.apple.security.app-sandbox');
}

// A file in a desktop app's data folder, where its host makes the folder, which src/main.js moves to the trash. A
// sandboxed app's folder is in its container, which another process reaches only once the Mac's user allows it, so the
// app's own code leaves the file there.
function leaveFileToTrash() {
    const folders = {
        darwin: () => !isSandboxed() && join(homedir(), 'Library', 'Application Support', id),
        win32: () => join(process.env.APPDATA, id),
        linux: () => join(process.env.XDG_DATA_HOME || join(homedir(), '.local', 'share'), id),
    };
    const folder = !platform && folders[process.platform]?.();
    if (!folder) return;
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, TRASHED_FILE), 'src/main.js moves this file to the trash');
}

// PowerShell's first Add-Type starts a cold C# compiler, which took over 20 s on the windows-11-arm runner. Done once
// before the app opens, outside the page's waits, it leaves the scripts that answer the page warm.
function warmPowerShell() {
    if (process.platform !== 'win32' || platform) return;
    try {
        execFileSync('powershell', ['-NoProfile', '-Command', "Add-Type -TypeDefinition 'public static class Warm {}'"], { encoding: 'utf8', timeout: WARM_TIMEOUT_MS });
    } catch (error) {
        console.error(`FAIL: PowerShell could not compile a script's C#: ${error.message}`);
        process.exit(1);
    }
}

async function open() {
    if (platform) {
        const project = `${root}/dist/${name}-${platform}`;
        if (!existsSync(project)) missing(project);
        const { default: openInSimulator, buildForSimulator } = await import('@crossbind/extension-app/src/actions/iosSimulator.js');
        const { buildApk } = await import('@crossbind/extension-app/src/actions/androidGradle.js');
        const { default: openOnDevice } = await import('@crossbind/extension-app/src/actions/androidDevice.js');
        if (platform !== 'ios') return openOnDevice(buildApk(project), { env });
        const built = buildForSimulator(project);
        return { ...openInSimulator(built, { env }), built };
    }
    // A macOS app is a bundle; a Linux or Windows app a directory named after its platform and arch.
    const { executable, close } = process.argv.includes('--msix') ? msixApp() : process.argv.includes('--installed') ? installedApp() : {
        executable: process.platform === 'darwin'
            ? `${root}/dist/${name}.app/Contents/MacOS/${name}`
            : `${root}/dist/${name}-${process.platform}-${process.arch}/${name}${process.platform === 'win32' ? '.exe' : ''}`,
        close: () => {},
    };
    // An MSIX package's alias is a reparse point that only Windows' process creation follows: its launch tells.
    if (!process.argv.includes('--msix') && !existsSync(executable)) missing(executable);
    // The links, as Windows and Linux hand an app one, among the launch's own arguments and its folder, which is not the
    // one it is launched again from: the page asks the app for its own link and for the arguments, and the probe for its
    // link.
    const cwd = realpathSync.native(root);
    const args = [
        LAUNCH_URL, ...FIRST_ARGS, FIRST_FILES.page[0], PROBE_URLS.launch, FIRST_FILES.probe, FIRST_FILES.page[1], `${pathToFileURL(join(cwd, FIRST_FILES.url)).href}?x=1#top`,
        `--cwd=${cwd}`,
    ];
    return { child: spawn(executable, args, { cwd, env: { ...process.env, ...env } }), close, executable };
}

// Where the installer put the app: in the disk image, mounted until the run ends, in /usr/bin, or in the user's
// programs.
function installedApp() {
    if (process.platform === 'darwin') {
        const image = `${root}/dist/${name}.dmg`;
        if (!existsSync(image)) missing(image);
        const mount = mkdtempSync(join(tmpdir(), 'crossbind-dmg-'));
        execFileSync('hdiutil', ['attach', '-quiet', '-nobrowse', '-readonly', '-mountpoint', mount, image]);
        const executable = `${mount}/${name}.app/Contents/MacOS/${name}`;
        const close = () => execFileSync('hdiutil', ['detach', '-quiet', '-force', mount]);
        if (!existsSync(executable)) {
            close();
            missing(executable);
        }
        return { executable, close };
    }
    if (process.platform === 'win32') return { executable: join(process.env.LOCALAPPDATA, 'Programs', appSettings.name ?? name, `${name}.exe`), close: () => {} };
    return { executable: `/usr/bin/${name}`, close: () => {} };
}

// The alias of an MSIX package's app in the user's WindowsApps folder, through which Windows starts the package's
// executable with the package's identity.
function msixApp() {
    return { executable: join(process.env.LOCALAPPDATA, 'Microsoft', 'WindowsApps', `${name}.exe`), close: () => {} };
}

// A desktop app's page asks app.relaunch() once its summary is out: the app leaves with 0, and the one it opens anew,
// which is no child of the run's and which the run ends, asks for an update first; one from its MSIX package, which asks
// for none, shows among Windows' processes.
const relaunch = { isAsked: false, hasLeft: false, hasOpened: false };
function awaitRelaunch() {
    if (relaunch.isAsked) return;
    relaunch.isAsked = true;
    setTimeout(() => finish(relaunch.hasLeft ? 'the app did not open anew after app.relaunch()' : 'the app did not quit after app.relaunch()'), RELAUNCH_TIMEOUT_MS);
}

function checkRelaunch() {
    if (relaunch.hasLeft && relaunch.hasOpened) finish();
}

function watchRelaunch() {
    const poll = setInterval(() => {
        const listed = spawnSync('tasklist', ['/FI', `IMAGENAME eq ${name}.exe`, '/NH', '/FO', 'CSV'], { encoding: 'utf8' }).stdout ?? '';
        if (!listed.includes(`"${name}.exe"`)) return;
        clearInterval(poll);
        relaunch.hasOpened = true;
        checkRelaunch();
    }, RELAUNCH_POLL_MS);
}

// The update updater() finds, which src/main.js installs twice: a newer version whose file its signature covers, which
// unpacks to no app, then the same version with that file changed, as one tampered with would be.
function serveUpdates() {
    const target = `${process.platform}-${process.arch}`;
    const file = Buffer.from('an update that unpacks to no app');
    const manifest = JSON.stringify({ version: '99.0.0', file: 'update.bin', signature: signUpdate(id, target, '99.0.0', file) });
    let downloads = 0;
    const server = createServer((request, response) => {
        if (request.url === `/${target}.update.json`) {
            response.end(manifest);
            // After the summary, it is the app app.relaunch() opened anew that asks.
            if (relaunch.isAsked) {
                relaunch.hasOpened = true;
                checkRelaunch();
            }
        } else if (request.url === '/update.bin') {
            downloads += 1;
            response.end(downloads === 1 ? file : Buffer.from('a tampered update'));
        } else {
            response.statusCode = 404;
            response.end();
        }
    });
    return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(UPDATE_PORT, '127.0.0.1', resolve);
    });
}

// The machine's own address on its network, which no web view takes for loopback.
function networkAddress() {
    return Object.values(networkInterfaces()).flat()
        .find((one) => one.family === 'IPv4' && !one.internal && !one.address.startsWith('169.254.'))?.address;
}

// The plain http and ws endpoint src/web-features.js tries at 127.0.0.1 and at the machine's address on its network. It
// answers any origin, and the private network preflight Chromium may send, so that a request that fails is one the web
// view refused; each one it hears before the suite's summary is shown, so one the web view never sent shows as none.
// It serves the page and the fetch's checks of e2e/endpoint.mjs as well, which it does not show.
const reached = [];
const fetchCounts = {};
// The page the endpoint serves the probe's origins: the built page at dist's top, which a runner that took the desktop app
// from another job lacks, else the page the desktop app carries.
function servedPage() {
    const top = join(root, 'dist');
    if (existsSync(join(top, 'index.html'))) return top;
    return join(top, process.platform === 'darwin' ? `${name}.app/Contents/Resources` : `${name}-${process.platform}-${process.arch}/resources`, 'page');
}
function serveReach() {
    const page = servedPage();
    const heard = (request, kind) => {
        if (FINISHED.test(out)) return;
        const preflight = request.headers['access-control-request-private-network'] ? ', private network preflight' : '';
        reached.push(`${kind} ${request.url} from ${request.socket.remoteAddress}, origin ${request.headers.origin}${preflight}`);
    };
    const server = createServer((request, response) => {
        if (answerPage(request, response, page) || answerFetch(request, response, fetchCounts)) return;
        heard(request, request.method);
        response.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*', 'access-control-allow-private-network': 'true' });
        response.end('ok');
    });
    server.on('upgrade', (request, socket) => {
        heard(request, 'upgrade');
        socket.on('error', () => {});
        const accept = createHash('sha1').update(`${request.headers['sec-websocket-key']}${WEBSOCKET_GUID}`).digest('base64');
        socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
        // A text frame of "ok", unmasked, as a server sends one.
        socket.write(Buffer.from([0x81, 2, 0x6f, 0x6b]));
    });
    return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(REACH_PORT, '0.0.0.0', resolve);
    });
}

// What a child of the run writes until it matches, within ASKED_TIMEOUT_MS.
function awaitOutput(child, pattern) {
    return new Promise((resolve, reject) => {
        let text = '';
        const timeout = setTimeout(() => reject(new Error(`it wrote nothing that matches ${pattern} in time`)), ASKED_TIMEOUT_MS);
        const read = (chunk) => {
            text += chunk;
            if (!pattern.test(text)) return;
            clearTimeout(timeout);
            child.stdout.off('data', read);
            resolve(text);
        };
        child.stdout.on('data', read);
        child.once('error', reject);
        child.once('exit', (code) => reject(new Error(`it exited with ${code}: ${text}`)));
    });
}

// On Linux a session bus of the run's own, on which e2e/tray-host.py plays the desktop's tray and notification server
// for the app.
async function startTrayHost() {
    if (platform || process.platform !== 'linux') return null;
    try {
        // Each goes as the run ends, however it ends.
        const bus = spawn('dbus-daemon', ['--session', '--nofork', '--print-address=1'], { stdio: ['ignore', 'pipe', 'inherit'] });
        process.once('exit', () => bus.kill());
        const address = (await awaitOutput(bus, /\n/)).trim();
        const host = spawn('python3', [join(import.meta.dirname, 'tray-host.py'), JSON.stringify({ id, tray: TRAY, notification: NOTIFICATION })], {
            env: { ...process.env, DBUS_SESSION_BUS_ADDRESS: address },
        });
        process.once('exit', () => host.kill());
        host.stderr.on('data', (chunk) => {
            out += `[tray host] ${chunk}`;
        });
        await awaitOutput(host, TRAY_HOST_READY);
        env.DBUS_SESSION_BUS_ADDRESS = address;
        return { bus, host };
    } catch (error) {
        console.error(`FAIL: the run's tray and notification server did not start, which needs dbus-daemon and python3 with PyGObject (apt install dbus python3-gi): ${error.message}\n${out}`);
        process.exit(1);
    }
}

let out = '';
checkIcon();
checkAppExtensions();
checkUrlSchemes();
checkFileTypes();
checkMetadata();
checkInstallers();
checkDepends();
leaveFileToTrash();
// A phone's app does not update itself.
if (!platform) await serveUpdates();
await serveReach();
const trayHost = await startTrayHost();
warmPowerShell();
// The Simulator shares its clipboard with the Mac's, which the page writes and cannot put back: iOS asks its user before
// an app reads another app's text. The run puts the Mac's back once it is done.
const macClipboard = platform === 'ios' ? spawnSync('pbpaste', { encoding: 'utf8' }).stdout : null;
// The adb crossbind opens the Android app with, which opens it with a link as well, and through which the device's
// loopback reaches the run's endpoint, as a dev server's port does.
const adb = platform === 'android' ? (await import('@crossbind/extension-app/src/actions/androidDevice.js')).adbPath() : undefined;
if (adb) execFileSync(adb, ['reverse', `tcp:${REACH_PORT}`, `tcp:${REACH_PORT}`]);
const { child: app, close, executable, built, device } = await open();
// An iOS app's extensions, which the run checks as it ends, once the app has run.
const extensionsProblem = () => (built ? installedProblem(built, device) ?? groupProblem(device) : undefined);

// The page asks for it once it listens: the app, launched again with LAUNCH_ARGS, the probe's link and the folder it is
// launched in, which the first app does not share, hands them to that app and leaves.
let isLaunchedAgain = false;
let hasLeft = false;
function launchAgain() {
    if (isLaunchedAgain || !executable || !LAUNCH_AGAIN.test(out)) return;
    isLaunchedAgain = true;
    try {
        const cwd = realpathSync.native(join(root, 'dist'));
        const args = [...LAUNCH_ARGS, PROBE_URLS.again, AGAIN_FILE, `--cwd=${cwd}`];
        const again = spawn(executable, args, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'ignore', 'pipe'] });
        const timeout = setTimeout(() => {
            again.kill();
            finish('the app launched again did not leave');
        }, ASKED_TIMEOUT_MS);
        again.stderr.on('data', (chunk) => {
            out += `[launched again] ${chunk}`;
        });
        again.once('error', (error) => finish(`the app cannot be launched again: ${error.message}`));
        again.on('exit', (code) => {
            clearTimeout(timeout);
            if (code !== 0) finish(`the app launched again exited with ${code}, not 0`);
            hasLeft = true;
        });
    } catch (error) {
        finish(`the app cannot be launched again: ${error.message}`);
    }
}

// The page of a macOS app asks for it once the probe has hidden the window: the app that runs opens again, as a click of
// its Dock icon opens it.
let isReopened = false;
function reopenApp() {
    if (isReopened || !executable || process.platform !== 'darwin' || !REOPEN_APP.test(out)) return;
    isReopened = true;
    const bundle = executable.slice(0, executable.lastIndexOf('.app/') + '.app'.length);
    const opened = spawnSync('open', ['-a', bundle], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS });
    if (opened.status !== 0) finish(`the app cannot be opened again: ${opened.error?.message ?? `${opened.stdout}${opened.stderr}`.trim()}`);
}

// The page of a macOS app asks for it once it listens: the app that runs opens a file of its type, as Finder opens it.
let isFileOpened = false;
function openFile() {
    if (isFileOpened || !executable || process.platform !== 'darwin' || !OPEN_FILE.test(out)) return;
    isFileOpened = true;
    const file = join(root, 'dist', OPENED_FILE);
    writeFileSync(file, 'crossbind e2e');
    const bundle = executable.slice(0, executable.lastIndexOf('.app/') + '.app'.length);
    const opened = spawnSync('open', ['-a', bundle, file], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS });
    if (opened.status !== 0) finish(`the app cannot be opened on ${file}: ${opened.error?.message ?? `${opened.stdout}${opened.stderr}`.trim()}`);
}

// The page of a Windows app asks for it once it listens: Windows asks the window whether the session may end, which the
// probe refuses, so the window answers no.
let isSessionAsked = false;
function askEndSession() {
    if (isSessionAsked || !executable || process.platform !== 'win32' || !END_SESSION.test(out)) return;
    isSessionAsked = true;
    try {
        const answer = execFileSync('powershell', ['-NoProfile', '-Command', END_SESSION_SCRIPT.replace('APP_PID', String(app.pid))], { encoding: 'utf8', timeout: END_SESSION_TIMEOUT_MS }).trim();
        if (answer !== '0') finish(`the window let its user's session end, which the probe refused: it answered ${answer}`);
    } catch (error) {
        finish(`the window could not be asked whether the session may end: ${error.message}`);
    }
}

// The page of an Android app asks for it once it listens: the system opens the app with a link, as when its user taps
// one, then with an https link of app({ links }), which reaches the app that names its package, as it would once its site
// verified it, on a file of its type, as a file manager hands it over, then the probe's of each, its scheme's last.
let isLinkOpened = false;
function openLink() {
    if (isLinkOpened || platform !== 'android' || !OPEN_LINK.test(out)) return;
    isLinkOpened = true;
    const appPackage = `dev.crossbind.${name.replace(/[^A-Za-z0-9.]/g, '_')}`;
    const pkg = `-p ${appPackage}`;
    const file = (named, type, provider = 'files') => `-t ${type} -d 'content://dev.crossbind.e2e.probe.${provider}/${named}'`;
    const opens = [
        `-d '${PHONE_URL}'`, `${pkg} -d '${PHONE_LINKS.page}'`,
        // Neither reaches the page: a file: address, which the activity is started with by its name, as its filters take
        // none, and a file of a provider of the app's own that no other app may read.
        `-n ${appPackage}/dev.crossbind.app.CrossbindActivity -t application/x-crossbind-e2e -d 'file:///proc/self/cmdline'`,
        file(PHONE_FILES.refused, 'application/x-crossbind-e2e', 'private'),
        file(PHONE_FILES.page, 'application/x-crossbind-e2e'),
        `${pkg} -d '${PHONE_LINKS.probe}'`, file(PHONE_FILES.probe, 'application/x-crossbind-probe'), file(PHONE_FILES.bare, 'application/x-crossbind-probe'),
        `-d '${PROBE_URLS.phone}'`,
    ];
    for (const open of opens) {
        const opened = spawnSync(adb, ['shell', `am start -W -a android.intent.action.VIEW ${open}`], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS });
        if (opened.status !== 0 || /Error:/.test(opened.stdout)) {
            finish(`the app cannot be opened with ${open}: ${opened.error?.message ?? `${opened.stdout}${opened.stderr}`.trim()}`);
            return;
        }
    }
}

// Sends commands to the page through WebView2's DevTools, in order, and gives the last one's result. The page has the
// focus a user's click gives it, unless isFocusEmulated is false.
async function devTools(commands, { isFocusEmulated = true } = {}) {
    const signal = AbortSignal.timeout(ASKED_TIMEOUT_MS);
    const targets = await (await fetch(`http://127.0.0.1:${DEVTOOLS_PORT}/json`, { signal })).json();
    const page = targets.find((target) => target.type === 'page');
    if (!page) throw new Error('WebView2 lists no page');
    const sent = [...(isFocusEmulated ? [{ method: 'Emulation.setFocusEmulationEnabled', params: { enabled: true } }] : []), ...commands];
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    try {
        const { error, result } = await new Promise((done, fail) => {
            signal.addEventListener('abort', () => fail(new Error('DevTools did not answer in time')));
            socket.onerror = () => fail(new Error('DevTools refused the connection'));
            socket.onopen = () => sent.forEach((command, index) => socket.send(JSON.stringify({ id: index + 1, ...command })));
            socket.onmessage = (event) => {
                const message = JSON.parse(event.data);
                if (message.id === sent.length) done(message);
            };
        });
        if (error || result?.exceptionDetails) throw new Error(JSON.stringify(error ?? result.exceptionDetails));
        return result;
    } finally {
        socket.close();
    }
}

// Runs an expression in the page, after the commands given before it, as a user's click would unless userGesture is
// false, and gives its value.
async function inPage(expression, userGesture = true, ...before) {
    const { result } = await devTools([...before, { method: 'Runtime.evaluate', params: { expression, userGesture, awaitPromise: true, returnByValue: true } }]);
    return result.value;
}

// What the expression gives that a button at the page's corner runs as DevTools clicks it with the mouse, as the page's
// user would, which the run waits for, as it may come after the click's answer.
async function onClick(expression) {
    const mouse = (type) => ({ method: 'Input.dispatchMouseEvent', params: { type, x: 20, y: 20, button: 'left', clickCount: 1 } });
    await inPage(`void (globalThis.crossbindClicked = new Promise((resolve) => {
        const button = document.body.appendChild(document.createElement('button'));
        button.style.cssText = 'position: fixed; left: 0; top: 0; width: 40px; height: 40px; z-index: 2147483647';
        button.onclick = () => { resolve(${expression}); button.remove(); };
        setTimeout(() => resolve('the click missed its button'), ${CLICK_TIMEOUT_MS});
    }))`, false);
    return inPage('globalThis.crossbindClicked', false, mouse('mousePressed'), mouse('mouseReleased'));
}

// The page reads the clipboard on its user's click alone.
async function readClipboard() {
    const read = "navigator.clipboard.readText().then(() => 'read', (error) => error.message)";
    try {
        const unclicked = await inPage(read, false);
        if (unclicked === 'read') finish("the page read the clipboard without its user's click");
        const clicked = await onClick(read);
        if (clicked !== 'read') finish(`the page could not read the clipboard on its user's click: ${clicked}`);
    } catch (error) {
        finish(`the clipboard could not be checked: ${error.message}`);
    }
}

// The page asks for it on Windows once it listens: the system's sleep and wake, reads of the clipboard, then its element
// full screen, then a new scale of the screen, after which the window must cover the screen still, then the page out of
// full screen.
let isScreenFilled = false;
// The element full screen on the user's click, as a page asks for it: one WebView2 refuses says how the page stood as it
// asked, its focus, its visibility and whether the click's activation reached it.
const FULL_SCREEN = `((stood) => document.documentElement.requestFullscreen().then(() => 'full', (error) => error.message + ' (' + stood + ')'))(
    'focus ' + document.hasFocus() + ', ' + document.visibilityState + ', activation ' + navigator.userActivation?.isActive)`;
// What FOREGROUND_SCRIPT says, doing what action names, or why it could not.
function foreground(action) {
    try {
        const script = FOREGROUND_SCRIPT.replace('ACTION', action).replace('APP_PID', String(app.pid));
        return execFileSync('powershell', ['-NoProfile', '-Command', script], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS }).trim();
    } catch (error) {
        return `the window in front is unknown: ${error.message}`;
    }
}
// The full screen click's answer, or why it gave none, as DevTools may go with the page.
const clickedFull = () => onClick(FULL_SCREEN).catch((error) => `the click failed: ${error.message}`);
async function fillScreen() {
    if (isScreenFilled || !FILL_SCREEN.test(out)) return;
    isScreenFilled = true;
    try {
        execFileSync('powershell', ['-NoProfile', '-Command', SLEEP_SCRIPT.replace('APP_PID', String(app.pid))], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS });
    } catch (error) {
        finish(`the window could not be told the system sleeps and wakes: ${error.message}`);
    }
    await readClipboard();
    try {
        // WebView2 grants full screen only to a page whose window has the focus, which DevTools' click does not give: the
        // run clicks the window first. The run's own times go beside the page's FULL SCREEN lines, which a failed run shows.
        console.log(`crossbind e2e: full screen clicked at ${new Date().toISOString()}; ${foreground('Click')}`);
        const entered = await clickedFull();
        if (entered !== 'full') {
            // What the page's focus is without DevTools', and the window clicked once more; then the page's click once
            // more, whose answer the run shows either way.
            const at = new Date().toISOString();
            const isFocused = await devTools([{ method: 'Runtime.evaluate', params: { expression: 'document.hasFocus()', returnByValue: true } }], { isFocusEmulated: false })
                .then(({ result }) => result.value, (error) => `unknown: ${error.message}`);
            const front = foreground('Click');
            const again = await clickedFull();
            const told = `${entered}, answered at ${at}; the page's own focus ${isFocused}; ${front}; asked again: ${again}`;
            if (again !== 'full') throw new Error(told);
            console.log(`crossbind e2e: full screen came at the second click: ${told}`);
        }
        await new Promise((done) => { setTimeout(done, SETTLE_MS); });
        const script = SCALE_SCRIPT.replace('APP_PID', String(app.pid));
        const covered = execFileSync('powershell', ['-NoProfile', '-Command', script], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS }).trim();
        if (covered !== 'covered') finish(`after a new scale of its screen, the window that fills the screen ${covered}`);
        await inPage('document.exitFullscreen()');
    } catch (error) {
        finish(`the window full screen could not be checked: ${error.message}`);
    }
}

// A project's page asks for it on Windows: its element full screen on its user's click, which fills its window under the
// window's title, as the host follows a page of the role app alone, then the page out of full screen.
let isWindowFilled = false;
const frameOfWindow = () => execFileSync('powershell', ['-NoProfile', '-Command', FRAME_SCRIPT.replace('APP_PID', String(app.pid))], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS }).trim();
async function fillServedWindow() {
    if (isWindowFilled || !FILL_WINDOW.test(out)) return;
    isWindowFilled = true;
    try {
        const before = frameOfWindow();
        console.log(`crossbind e2e: the project's full screen clicked at ${new Date().toISOString()}; ${foreground('Click')}`);
        let entered = await clickedFull();
        if (entered !== 'full') entered = `${entered}; asked again: ${foreground('Click')}, ${await clickedFull()}`;
        if (!entered.endsWith('full')) throw new Error(`the project's page was not shown full screen: ${entered}`);
        await new Promise((done) => { setTimeout(done, SETTLE_MS); });
        const during = frameOfWindow();
        await inPage('document.exitFullscreen()');
        if (!before.startsWith('titled') || during !== before) finish(`a project's element full screen took its window, ${before}, which then was ${during}`);
        else console.log(`crossbind e2e: a project's element full screen left its window ${during}`);
    } catch (error) {
        finish(`a project's full screen could not be checked: ${error.message}`);
    }
}

// The page asks for them once it shows its notification and listens: clicks of the tray's icon, of the menu's first
// item with checked and of the notification, which the tray host makes on Linux.
let isTrayClicked = false;
function clickTray() {
    if (isTrayClicked || !CLICK_TRAY.test(out)) return;
    isTrayClicked = true;
    if (trayHost) {
        trayHost.host.stdin.write('click\n');
        return;
    }
    const clicked = TRAY.menu.findIndex((item) => 'checked' in item);
    const downs = TRAY.menu.slice(0, clicked + 1).filter((item) => item.type !== 'separator').length;
    try {
        const script = TRAY_SCRIPT.replace('APP_PID', String(app.pid)).replace('DOWNS', String(downs));
        execFileSync('powershell', ['-NoProfile', '-Command', script], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS });
    } catch (error) {
        finish(`the tray could not be clicked: ${error.message}`);
    }
}

// The page tells it when Windows took no tray icon. A session that takes none, as a CI runner's may be, refuses the run's
// own icon as well; one that takes the run's refused the app's alone.
let isAreaChecked = false;
function checkNotificationArea() {
    const refused = out.match(NO_NOTIFICATION_AREA);
    if (isAreaChecked || !refused) return;
    isAreaChecked = true;
    try {
        const probe = execFileSync('powershell', ['-NoProfile', '-Command', ICON_PROBE_SCRIPT], { encoding: 'utf8', timeout: ASKED_TIMEOUT_MS }).trim();
        if (probe === 'added') finish(`Windows took the run's own tray icon, but not the app's: ${refused[0].trim()}`);
        else console.log(`note: this Windows session takes no tray icon, as the run's own was ${probe}, so the app's tray and notification went unclicked: ${refused[0].trim()}`);
    } catch (error) {
        finish(`the run's own tray icon could not be tried: ${error.message}`);
    }
}

function finish(problem) {
    clearTimeout(timer);
    app.kill();
    if (macClipboard !== null) spawnSync('pbcopy', { input: macClipboard });
    // Whatever the run found, the app app.relaunch() may have opened anew holds the app's one instance from the next.
    if (relaunch.isAsked) {
        if (process.platform === 'win32') spawnSync('taskkill', ['/F', '/IM', `${name}.exe`]);
        else spawnSync('pkill', ['-f', `/${name}$`]);
    }
    // The disk image an app ran from detaches once the app is stopped; a failure to does not change the suite's result.
    try {
        close();
    } catch (error) {
        console.error(`warning: ${error.message}`);
    }
    const summary = out.match(CONFORMANCE);
    const features = (out.match(PAGE_GETS) ?? []).map((line) => line.trimEnd());
    if (features.length > 0) console.log(`what the page gets:\n${features.join('\n')}\nwhat reached the run's endpoint:\n${reached.join('\n') || 'nothing'}`);
    // A runner that trusts the key the app is signed with has the updater hold an update to that signer.
    const signer = process.env.CROSSBIND_E2E_UPDATE_SIGNER;
    // The tray took the icon away as the page asked, before the app quit to open anew.
    const removed = out.indexOf(TRAY_HOST_REMOVED);
    const failure = problem
        ?? (summary ? extensionsProblem() : undefined)
        ?? (isLaunchedAgain && !hasLeft ? 'the app launched again had not left when the suite finished' : undefined)
        ?? (signer && summary && !out.includes(`is not signed by ${signer}`) ? `the updater did not hold the update to the app's signer, ${signer}` : undefined)
        ?? (summary && process.argv.includes('--msix') !== out.includes(PACKAGED)
            ? `the app ${process.argv.includes('--msix') ? 'did not hear' : 'heard'} that it runs from its MSIX package` : undefined)
        ?? (trayHost && summary && !(removed >= 0 && removed < summary.index) ? "the tray kept the app's icon after tray.remove()" : undefined);
    if (failure || !summary) {
        // A phone's own log as the run failed: what its system did with the app, which the app's lines do not tell.
        const logged = platform ? `\n--- what the device logged lately:\n${deviceLog({ platform, adb, device, name })}` : '';
        console.error(`FAIL: ${failure ?? 'the app failed the conformance suite'}:\n${out}${logged}`);
        process.exit(1);
    }
    console.log(`ok: ${platform ?? `${process.platform}-${process.arch}`} app: ${summary[0]}`);
    process.exit(0);
}

const timer = setTimeout(() => finish('the suite did not finish in time'), RUN_TIMEOUT_MS);
// A desktop app that passed opens anew, which the run waits for; any other summary ends the run.
const summarized = () => (!platform && CONFORMANCE.test(out) ? awaitRelaunch() : finish());
app.stdout.on('data', (chunk) => {
    out += chunk;
    launchAgain();
    reopenApp();
    openFile();
    askEndSession();
    openLink();
    fillScreen();
    fillServedWindow();
    clickTray();
    checkNotificationArea();
    if (FINISHED.test(out)) summarized();
});
app.stderr.on('data', (chunk) => {
    out += chunk;
    launchAgain();
    reopenApp();
    openFile();
    askEndSession();
    openLink();
    fillScreen();
    fillServedWindow();
    clickTray();
    checkNotificationArea();
    if (FINISHED.test(out)) summarized();
});
trayHost?.host.stdout.on('data', (chunk) => {
    out += chunk;
    const found = out.match(TRAY_HOST_FAIL);
    if (found) finish(`the tray host found that ${found[1]}`);
});
// An app that leaves at once, having said nothing, handed its launch to another instance of it. What it wrote last may
// come after its exit.
app.on('exit', (code) => setTimeout(() => {
    if (!relaunch.isAsked) {
        finish(code === 0 && !out ? 'the app handed its launch to an instance of it that runs already: close that one' : `the app exited with ${code} before the suite finished`);
    }
    if (code !== 0) finish(`the app exited with ${code} after app.relaunch(), not 0`);
    relaunch.hasLeft = true;
    if (process.argv.includes('--msix')) watchRelaunch();
    checkRelaunch();
}, EXIT_SETTLE_MS));
