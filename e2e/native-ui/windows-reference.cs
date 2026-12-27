// Standalone Win32 drawing probe. The parent stays hidden. WM_PRINT only
// paints controls created here, into the fixture's own memory DC.
using System;
using System.ComponentModel;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;

sealed class Reference : IDisposable {
    [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    static extern IntPtr CreateWindowEx(int ex, string type, string title, uint style,
        int x, int y, int w, int h, IntPtr parent, IntPtr id, IntPtr instance, IntPtr param);
    [DllImport("user32.dll")] static extern bool DestroyWindow(IntPtr window);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    static extern IntPtr SendMessage(IntPtr window, uint message, IntPtr w, IntPtr l);
    [DllImport("gdi32.dll")] static extern IntPtr GetStockObject(int index);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern IntPtr GetModuleHandle(string name);
    [DllImport("comctl32.dll")] static extern void InitCommonControls();
    [DllImport("uxtheme.dll")] static extern bool IsAppThemed();
    [DllImport("kernel32.dll")] static extern bool IsWow64Process2(IntPtr process, out ushort emulated, out ushort native);
    [DllImport("kernel32.dll")] static extern IntPtr GetCurrentProcess();

    const uint Caption = 0x4000 | 0x0200 | 0x0080; // SS_ENDELLIPSIS | SS_CENTERIMAGE | SS_NOPREFIX
    const uint TabStop = 0x10000;
    const uint Check = 0x00f1, ReadCheck = 0x00f0;
    static readonly IntPtr Zero = IntPtr.Zero;
    static readonly IntPtr FontHandle = GetStockObject(17);
    readonly IntPtr parent;
    readonly Bitmap bitmap;

    Reference(int width, int height) {
        parent = CreateWindowEx(0, "STATIC", "", 0x80000000, 0, 0, width, height,
            Zero, Zero, GetModuleHandle(null), Zero);
        if (parent == Zero) throw new Win32Exception();
        bitmap = new Bitmap(width, height, PixelFormat.Format24bppRgb);
        using (var g = Graphics.FromImage(bitmap)) g.Clear(SystemColors.Control);
    }

    void Add(string type, string text, uint style, int x, int y, int w, int h, bool selected = false) {
        var child = CreateWindowEx(0, type, text, 0x50000000 | style, x, y, w, h,
            parent, Zero, GetModuleHandle(null), Zero);
        if (child == Zero) throw new Win32Exception();
        SendMessage(child, 0x0030, FontHandle, Zero); // WM_SETFONT
        if (selected) {
            SendMessage(child, Check, new IntPtr(1), Zero);
            if (SendMessage(child, ReadCheck, Zero, Zero).ToInt32() != 1)
                throw new InvalidOperationException("Control did not accept the checked state");
        }
        using (var part = new Bitmap(w, h, PixelFormat.Format24bppRgb)) {
            using (var g = Graphics.FromImage(part)) {
                g.Clear(SystemColors.Control);
                var dc = g.GetHdc();
                try {
                    // PRF_NONCLIENT | PRF_CLIENT | PRF_ERASEBKGND
                    SendMessage(child, 0x0317, dc, new IntPtr(14));
                } finally { g.ReleaseHdc(dc); }
            }
            using (var g = Graphics.FromImage(bitmap)) g.DrawImageUnscaled(part, x, y);
        }
    }

    void Save(string name) {
        bitmap.Save(Path.Combine("reference", name + ".png"), ImageFormat.Png);
    }

    public void Dispose() {
        DestroyWindow(parent);
        bitmap.Dispose();
    }

    // Match the 96 DPI layout and styles in extensions/native-ui/native/windows.cpp.
    static void Toolbar(int width, string[] labels, int tabs, int selected, string name) {
        using (var image = new Reference(width, 36)) {
            int step = Math.Min(112, (width - 4) / (labels.Length + 1));
            int x = width - 4 - labels.Length * step;
            image.Add("STATIC", "Field notes", Caption, 4, 4, x - 8, 28);
            for (int i = 0; i < labels.Length; i++, x += step) {
                uint style = i < tabs ? 0x1009u : 0u; // BS_PUSHLIKE | BS_RADIOBUTTON, BS_PUSHBUTTON
                image.Add("BUTTON", labels[i], TabStop | style, x, 4, step - 4, 28, i == selected);
            }
            image.Save(name);
        }
    }

    // The client area of the native form in win-sheet.h, including its footer.
    static void Sheet(int width, bool pinned) {
        using (var image = new Reference(width, 184)) {
            int inner = width - 24, label = inner / 3;
            image.Add("STATIC", "Observation", Caption, 12, 12, label, 30);
            image.Add("EDIT", "Morning walk", TabStop | 0x800080, 12 + label, 12, inner - label, 30);
            image.Add("BUTTON", "Pinned", TabStop | 3, 12, 52, inner, 30, pinned);
            image.Add("BUTTON", "Save note", TabStop, 12, 92, inner, 30);
            image.Add("BUTTON", "Cancel", TabStop, 12, 132, 92, 30);
            image.Save("sheet-" + width + "-" + (pinned ? "on" : "off"));
        }
    }

    static void Main() {
        InitCommonControls();
        Directory.CreateDirectory("reference");
        ushort emulated, native;
        if (!IsWow64Process2(GetCurrentProcess(), out emulated, out native)) throw new Win32Exception();
        using (var font = Font.FromHfont(FontHandle)) {
            string facts = String.Format("os={0} native={1:X4} emulated={2:X4} themed={3} font={4} pt={5}",
                Environment.OSVersion.Version, native, emulated, IsAppThemed(), font.Name, font.SizeInPoints);
            Console.WriteLine(facts);
            File.WriteAllText("reference/platform.txt", facts);
        }
        string[][] sets = {
            new [] { "Add" },
            new [] { "Learn", "Playground", "Projects", "Settings", "Add" },
            new [] { "Learn", "Playground", "Projects", "Settings", "More", "Add", "Settings", "Close" }
        };
        foreach (int width in new [] { 320, 512, 720, 1024, 1280, 1600 }) {
            foreach (var labels in sets) {
                int tabs = labels.Length == 8 ? 5 : labels.Length - 1;
                Toolbar(width, labels, tabs, tabs == 0 ? -1 : 0, "win-" + width + "-" + labels.Length);
            }
        }
        foreach (int width in new [] { 320, 480 }) {
            Sheet(width, true);
            Sheet(width, false);
        }
        Toolbar(720, new [] { "Öğren", "Deneme alanı", "Projeler", "Ayarlar", "Ekle" }, 4, 1, "tr");
        Toolbar(720, new [] { "تعلّم", "ساحة التجربة", "المشاريع", "الإعدادات", "أضف" }, 4, 2, "ar");
    }
}
