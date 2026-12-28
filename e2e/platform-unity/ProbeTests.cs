using System;
using System.Runtime.InteropServices;
using System.Text;
using NUnit.Framework;

namespace Crossbind.Tests
{
    public class ProbeTests
    {
        // Pass a null output slot only in the test, outside the managed API.
        [DllImport("crossbind_probe_cpp", EntryPoint = "probe_copy", CallingConvention = CallingConvention.Cdecl)]
        private static extern int InvalidCpp(IntPtr data, UIntPtr length, IntPtr slot);
        [DllImport("crossbind_probe_rust", EntryPoint = "probe_copy", CallingConvention = CallingConvention.Cdecl)]
        private static extern int InvalidRust(IntPtr data, UIntPtr length, IntPtr slot);

        [TestCase(false)]
        [TestCase(true)]
        public void RoundTrip(bool rust)
        {
            Probe probe = rust ? Probe.Rust : Probe.Cpp;
            Assert.AreEqual(42L, probe.Add(-5, 47));
            Assert.AreEqual(2147483648L, probe.Add(int.MaxValue, 1));
            Assert.AreEqual("", probe.Echo(""));
            Assert.Throws<ArgumentNullException>(() => probe.Echo(null));
            Assert.Throws<EncoderFallbackException>(() => probe.Echo("\ud800"));
            int status = rust
                ? InvalidRust(IntPtr.Zero, UIntPtr.Zero, IntPtr.Zero)
                : InvalidCpp(IntPtr.Zero, UIntPtr.Zero, IntPtr.Zero);
            Assert.AreEqual(1, status);
            for (int i = 0; i < 32; i++)
            {
                string text = "İzmir\0🌊" + i;
                Assert.AreEqual(text, probe.Echo(text));
            }
        }

#if CROSSBIND_MONO_PROBE
        public static void Main()
        {
            var tests = new ProbeTests();
            tests.RoundTrip(false);
            tests.RoundTrip(true);
            Console.WriteLine("PASS Unity Mono C++ and Rust");
        }
#endif
    }
}
