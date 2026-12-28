using System;
using UnityEditor;
using UnityEditor.Build;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;

public static class BuildProbe
{
    // Invoked in the disposable batch project, never in an existing game.
    public static void Run()
    {
        ProbePlayer.Check();
        const string path = "Assets/Probe.unity";
        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        if (!EditorSceneManager.SaveScene(scene, path)) throw new InvalidOperationException("Cannot save probe scene");
        PlayerSettings.productName = "Probe";
        var cpu = Environment.GetEnvironmentVariable("CROSSBIND_PROBE_CPU");
        if (cpu != "arm64" && cpu != "x64") throw new InvalidOperationException("Expected a macOS x64 or arm64 CPU");
        PlayerSettings.SetArchitecture(NamedBuildTarget.Standalone, cpu == "arm64" ? 1 : 0);
        PlayerSettings.SetScriptingBackend(NamedBuildTarget.Standalone, ScriptingImplementation.Mono2x);
        var report = BuildPipeline.BuildPlayer(new BuildPlayerOptions
        {
            scenes = new[] { path },
            locationPathName = "Build/Probe.app",
            target = BuildTarget.StandaloneOSX,
        });
        if (report.summary.result != BuildResult.Succeeded) throw new InvalidOperationException("Unity Player build failed");
    }
}
