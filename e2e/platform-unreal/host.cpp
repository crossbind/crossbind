#include "ProbeBridge.h"
#include <cstdio>
#ifdef _WIN32
#include <windows.h>
#else
#include <dlfcn.h>
#endif

using CrossbindProbeAbi::FProducer;

static bool Check(const FProducer& Api)
{
    // UTF-8 with an embedded NUL and a four-byte code point.
    const uint8_t Input[] = { 0xc4, 0xb0, 0, 0xf0, 0x9f, 0x8c, 0x8a };
    uint8_t Output[sizeof Input]{};
    if (!Api.IsReady() || Api.Add(17, 25) != 42 || Api.Add(INT32_MAX, 1) != INT64_C(2147483648)) return false;
    if (Api.CopyInto(nullptr, 1, Output) || Api.CopyInto(Input, 1, nullptr)) return false;
    if (!Api.CopyInto(nullptr, 0, nullptr)) return false;
    for (int i = 0; i < 2; ++i)
    {
        if (!Api.CopyInto(Input, sizeof Input, Output) || memcmp(Input, Output, sizeof Input)) return false;
    }
    FProducer Incomplete = Api;
    Incomplete.Free = nullptr;
    return !Incomplete.IsReady() && !Incomplete.CopyInto(Input, sizeof Input, Output);
}

int main(int argc, char** argv)
{
    if (argc != 3) return 1;
    for (int i = 1; i < argc; ++i)
    {
#ifdef _WIN32
        auto Library = LoadLibraryA(argv[i]);
        if (!Library) return 2;
        const auto Api = FProducer::Bind([Library](const char* Name) { return GetProcAddress(Library, Name); });
        const bool Passed = Check(Api);
        if (!FreeLibrary(Library)) return 3;
#else
        auto Library = dlopen(argv[i], RTLD_NOW | RTLD_LOCAL);
        if (!Library) return 2;
        const auto Api = FProducer::Bind([Library](const char* Name) { return dlsym(Library, Name); });
        const bool Passed = Check(Api);
        if (dlclose(Library)) return 3;
#endif
        if (!Passed) return 4;
        std::printf("PASS %s\n", argv[i]);
    }
}
