// The app's window brought out from behind other windows on Windows, as its user would, each way saying which window
// was in front: while another is, Escape closes what a user's Escape closes, as the Start menu that the windows-11-arm
// runners open at sign-in; then each window over the app's middle minimized, as the console of WSL's install prompt that
// those runners open during a job. Clear stops there, which a read of the screen's pixels needs; Click then clicks a part
// of the app's window that no other window covers, which Windows answers by bringing the window to the front, as no call
// of a process in the back can. A C# class for Add-Type, with System, System.Text and System.Runtime.InteropServices in
// use.
export const FOREGROUND_TYPE = String.raw`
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
    static string InFront(IntPtr app) {
        IntPtr front = GetForegroundWindow();
        return front == app ? "the app's window" : front == IntPtr.Zero ? "no window" : Describe(front);
    }
    static Rect ClientOf(IntPtr app) {
        Rect client;
        if (!GetClientRect(app, out client)) throw new Exception("where the app's window is cannot be read");
        return client;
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
        for (int waited = 0; GetForegroundWindow() != app && waited < WAIT_MS; waited += POLL_MS) System.Threading.Thread.Sleep(POLL_MS);
    }
    static string Clearing(IntPtr app) {
        int escapes = 0;
        for (; GetForegroundWindow() != app && escapes < ESCAPES; escapes += 1) {
            keybd_event(ESCAPE, 0, 0, UIntPtr.Zero);
            keybd_event(ESCAPE, 0, KEY_UP, UIntPtr.Zero);
            System.Threading.Thread.Sleep(WAIT_MS / 4);
        }
        Rect client = ClientOf(app);
        string minimized = "";
        for (int tries = 0; tries < MINIMIZES; tries += 1) {
            IntPtr over = Over(Spot(app, client, 0));
            if (over == app || over == IntPtr.Zero) break;
            minimized += Describe(over) + ", ";
            ShowWindowAsync(over, MINIMIZE);
            System.Threading.Thread.Sleep(WAIT_MS / 4);
        }
        return string.Format("{0} Escape and minimized {1}", escapes, minimized.Length > 0 ? minimized.TrimEnd(' ', ',') : "nothing");
    }
    public static string Clear(IntPtr app) {
        string was = InFront(app);
        return string.Format("{0} was in front; then {1}", was, Clearing(app));
    }
    public static string Click(IntPtr app) {
        string was = InFront(app);
        string done = Clearing(app);
        Rect client = ClientOf(app);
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
`;

// The PowerShell script that does what action, Clear or Click, names to the main window of the process pid, and prints
// what it did.
export const foregroundScript = (action, pid) => `
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Text;
using System.Runtime.InteropServices;
${FOREGROUND_TYPE}
'@
[Foreground]::${action}((Get-Process -Id ${pid}).MainWindowHandle)
`;

// The PowerShell script of a small window in the screen's corner, which takes the front and holds it from an app that
// opens, until a click on the app or, if it closes on it, an Escape.
export const holdFrontScript = (closesOnEscape) => `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Holder {
    [DllImport("user32.dll")] static extern bool SetCursorPos(int x, int y);
    [DllImport("user32.dll")] static extern void mouse_event(uint flags, int x, int y, uint data, UIntPtr extra);
    [DllImport("user32.dll")] static extern bool LockSetForegroundWindow(uint code);
    public static void Click(int x, int y) {
        SetCursorPos(x, y);
        mouse_event(0x0002, 0, 0, 0, UIntPtr.Zero);
        mouse_event(0x0004, 0, 0, 0, UIntPtr.Zero);
    }
    public static void Hold() { LockSetForegroundWindow(1); }
}
'@
$form = New-Object System.Windows.Forms.Form -Property @{ Text = 'in front'; StartPosition = 'Manual'; Left = 0; Top = 0; Width = 300; Height = 200; TopMost = $true }
$timer = New-Object System.Windows.Forms.Timer -Property @{ Interval = 200 }
$timer.Add_Tick({ [Holder]::Hold() })
${closesOnEscape ? "$form.KeyPreview = $true\n$form.Add_KeyDown({ if ($_.KeyCode -eq 'Escape') { $form.Close() } })" : ''}
$form.Add_Shown({ [Holder]::Click(150, 120); $timer.Start(); [Console]::WriteLine('shown') })
[System.Windows.Forms.Application]::Run($form)
`;
