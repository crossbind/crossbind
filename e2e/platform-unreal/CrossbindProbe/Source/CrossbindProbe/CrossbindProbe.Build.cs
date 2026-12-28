using System.IO;
using UnrealBuildTool;

public class CrossbindProbe : ModuleRules
{
    public CrossbindProbe(ReadOnlyTargetRules Target) : base(Target)
    {
        if (Target.Platform != UnrealTargetPlatform.Win64 || Target.Architectures.SingleArchitecture != UnrealArch.X64)
            throw new BuildException("CrossbindProbe requires Win64 x64.");

        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.Add("Core");
        PrivateDependencyModuleNames.Add("Projects");
        foreach (string Library in new[] { "CrossbindProbeCpp.dll", "CrossbindProbeRust.dll" })
        {
            string FileName = Path.Combine(PluginDirectory, "Binaries", "Win64", Library);
            if (!File.Exists(FileName))
                throw new BuildException("Missing " + FileName + ". Install the complete CrossbindProbe plugin from the generated ZIP.");
            RuntimeDependencies.Add(FileName, StagedFileType.NonUFS);
        }
    }
}
