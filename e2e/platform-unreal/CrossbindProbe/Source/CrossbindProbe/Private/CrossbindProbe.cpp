#include "CrossbindProbe.h"
#include "HAL/PlatformProcess.h"
#include "Interfaces/IPluginManager.h"
#include "Misc/CommandLine.h"
#include "Misc/Parse.h"
#include "Misc/Paths.h"
#include "Modules/ModuleManager.h"
#include "ProbeBridge.h"

class FCrossbindProbeModule final : public ICrossbindProbeModule
{
    struct FLibrary
    {
        void* Handle = nullptr;
        CrossbindProbeAbi::FProducer Api;

        void Close()
        {
            Api = {};
            if (Handle) FPlatformProcess::FreeDllHandle(Handle);
            Handle = nullptr;
        }

        void Open(const FString& File)
        {
            if (FPaths::FileExists(File)) Handle = FPlatformProcess::GetDllHandle(*File);
            if (Handle)
            {
                Api = CrossbindProbeAbi::FProducer::Bind([this](const char* Name)
                {
                    return FPlatformProcess::GetDllExport(Handle, ANSI_TO_TCHAR(Name));
                });
            }
            if (!Api.IsReady())
            {
                Close();
                UE_LOG(LogTemp, Error, TEXT("CrossbindProbe cannot load the C exports of %s"), *File);
            }
        }
    };

    FLibrary Cpp, Rust;

    const CrossbindProbeAbi::FProducer* Find(ECrossbindProducer Language) const
    {
        switch (Language)
        {
            case ECrossbindProducer::Cpp: return &Cpp.Api;
            case ECrossbindProducer::Rust: return &Rust.Api;
            default: return nullptr;
        }
    }

public:
    void StartupModule() override
    {
        const TSharedPtr<IPlugin> Plugin = IPluginManager::Get().FindPlugin(TEXT("CrossbindProbe"));
        if (!Plugin)
        {
            UE_LOG(LogTemp, Error, TEXT("Missing CrossbindProbe plugin directory"));
            return;
        }
        const FString Directory = FPaths::ConvertRelativePathToFull(Plugin->GetBaseDir() / TEXT("Binaries/Win64"));
        Cpp.Open(Directory / TEXT("CrossbindProbeCpp.dll"));
        Rust.Open(Directory / TEXT("CrossbindProbeRust.dll"));
        if (FParse::Param(FCommandLine::Get(), TEXT("CrossbindProbeTest")))
        {
            const TArray<uint8> Input{ 0xc4, 0xb0, 0, 0xf0, 0x9f, 0x8c, 0x8a };
            for (const auto Language : { ECrossbindProducer::Cpp, ECrossbindProducer::Rust })
            {
                int64 Result = 0;
                TArray<uint8> Output;
                if (!Add(Language, 17, 25, Result) || Result != 42 || !CopyBytes(Language, Input, Output) || Output != Input)
                {
                    UE_LOG(LogTemp, Error, TEXT("CrossbindProbeTest failed for %s"),
                        Language == ECrossbindProducer::Cpp ? TEXT("C++") : TEXT("Rust"));
                    return;
                }
            }
            UE_LOG(LogTemp, Display, TEXT("CrossbindProbeTest passed for C++ and Rust"));
        }
    }

    void ShutdownModule() override
    {
        Rust.Close();
        Cpp.Close();
    }

    bool Add(ECrossbindProducer Language, int32 Left, int32 Right, int64& Result) const override
    {
        const auto* Api = Find(Language);
        if (!Api || !Api->IsReady()) return false;
        Result = Api->Add(Left, Right);
        return true;
    }

    bool CopyBytes(ECrossbindProducer Language, const TArray<uint8>& Input, TArray<uint8>& Output) const override
    {
        const auto* Api = Find(Language);
        if (!Api || !Api->IsReady()) return false;
        TArray<uint8> Bytes;
        Bytes.SetNumUninitialized(Input.Num());
        if (!Api->CopyInto(Input.GetData(), Input.Num(), Bytes.GetData())) return false;
        Output = MoveTemp(Bytes);
        return true;
    }
};

IMPLEMENT_MODULE(FCrossbindProbeModule, CrossbindProbe)
