using System;
using System.Runtime.InteropServices;
using System.Text;

namespace Crossbind
{
    // Keep each allocation paired with the producer that returned it.
    public sealed class Probe
    {
        [StructLayout(LayoutKind.Sequential)]
        private struct Buffer
        {
            internal IntPtr Data;
            internal UIntPtr Length;
        }

        private const string CppLibrary = "crossbind_probe_cpp";
        private const string RustLibrary = "crossbind_probe_rust";

        [DllImport(CppLibrary, EntryPoint = "probe_add", CallingConvention = CallingConvention.Cdecl)]
        private static extern long CppAdd(int left, int right);
        [DllImport(CppLibrary, EntryPoint = "probe_copy", CallingConvention = CallingConvention.Cdecl)]
        private static extern int CppCopy([In] byte[] input, UIntPtr length, ref Buffer slot);
        [DllImport(CppLibrary, EntryPoint = "probe_free", CallingConvention = CallingConvention.Cdecl)]
        private static extern void CppFree(ref Buffer slot);

        [DllImport(RustLibrary, EntryPoint = "probe_add", CallingConvention = CallingConvention.Cdecl)]
        private static extern long RustAdd(int left, int right);
        [DllImport(RustLibrary, EntryPoint = "probe_copy", CallingConvention = CallingConvention.Cdecl)]
        private static extern int RustCopy([In] byte[] input, UIntPtr length, ref Buffer slot);
        [DllImport(RustLibrary, EntryPoint = "probe_free", CallingConvention = CallingConvention.Cdecl)]
        private static extern void RustFree(ref Buffer slot);

        private delegate int Copy(byte[] input, UIntPtr length, ref Buffer slot);
        private delegate void Release(ref Buffer slot);
        private readonly Func<int, int, long> add;
        private readonly Copy copy;
        private readonly Release release;
        private static readonly UTF8Encoding Utf8 = new UTF8Encoding(false, true);

        public static readonly Probe Cpp = new Probe(CppAdd, CppCopy, CppFree);
        public static readonly Probe Rust = new Probe(RustAdd, RustCopy, RustFree);

        private Probe(Func<int, int, long> add, Copy copy, Release release)
        {
            this.add = add;
            this.copy = copy;
            this.release = release;
        }

        public long Add(int left, int right) => add(left, right);

        public string Echo(string value)
        {
            if (value == null) throw new ArgumentNullException(nameof(value));
            byte[] bytes = Utf8.GetBytes(value);
            UIntPtr length = new UIntPtr((uint)bytes.Length);
            Buffer slot = new Buffer();
            int status = copy(bytes, length, ref slot);
            if (status == 2) throw new OutOfMemoryException();
            if (status != 0) throw new InvalidOperationException("probe_copy failed: " + status);
            try
            {
                if (slot.Length != length || (bytes.Length != 0 && slot.Data == IntPtr.Zero))
                    throw new InvalidOperationException("Unexpected native buffer");
                if (bytes.Length == 0) return string.Empty;
                byte[] output = new byte[bytes.Length];
                Marshal.Copy(slot.Data, output, 0, output.Length);
                return Utf8.GetString(output);
            }
            finally
            {
                release(ref slot);
                if (slot.Data != IntPtr.Zero || slot.Length != UIntPtr.Zero)
                    throw new InvalidOperationException("probe_free did not clear the slot");
            }
        }
    }
}
