using System;
using System.Text;
using Crossbind;
using UnityEngine;

public static class ProbePlayer
{
    public static void Check()
    {
        foreach (var probe in new[] { Probe.Cpp, Probe.Rust })
        {
            const string text = "İzmir\0🌊";
            if (probe.Add(17, 25) != 42 || probe.Add(int.MaxValue, 1) != 2147483648L || probe.Echo(text) != text)
                throw new InvalidOperationException("Incorrect native result");
            try
            {
                probe.Echo("\ud800");
                throw new InvalidOperationException("Invalid UTF-16 was accepted");
            }
            catch (EncoderFallbackException) { }
        }
    }

#if !UNITY_EDITOR
    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
    private static void Run()
    {
        try
        {
            Check();
            Debug.Log("PASS Unity Player C++ and Rust");
            Application.Quit(0);
        }
        catch (Exception error)
        {
            Debug.LogException(error);
            Application.Quit(1);
        }
    }
#endif

#if CROSSBIND_MONO_PROBE
    public static void Main()
    {
        Check();
        Console.WriteLine("PASS Unity Player checks under Mono");
    }
#endif
}
