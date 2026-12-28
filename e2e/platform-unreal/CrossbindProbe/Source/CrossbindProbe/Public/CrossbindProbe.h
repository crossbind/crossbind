#pragma once

#include "CoreMinimal.h"
#include "Modules/ModuleInterface.h"

enum class ECrossbindProducer : uint8 { Cpp, Rust };

class CROSSBINDPROBE_API ICrossbindProbeModule : public IModuleInterface
{
public:
    virtual bool Add(ECrossbindProducer Language, int32 Left, int32 Right, int64& Result) const = 0;
    // UTF-8 is passed as counted bytes. Embedded zero bytes are preserved.
    virtual bool CopyBytes(ECrossbindProducer Language, const TArray<uint8>& Input, TArray<uint8>& Output) const = 0;
};
