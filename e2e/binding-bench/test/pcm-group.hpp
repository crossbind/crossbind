// Local Wasm benchmark only. The group is eight independent clips, so
// calling mix once across their concatenation would leak filter history.
namespace bench {
inline void monoGroup(crossbind::PointerHandle input, crossbind::PointerHandle output, int frames) {
    if ((frames != 128 && frames != 4096) || input == output)
        throw std::invalid_argument("invalid PCM group");
    const auto *src = bytes(input, 8 * frames * 4);
    auto *dst = bytes(output, 8 * frames * 2, true);
    for (int i = 0; i < 8; ++i)
        mix(src + i * frames * 4, dst + i * frames * 2, frames);
}
}
EMSCRIPTEN_BINDINGS(BenchAudioGroup) { emscripten::function("benchMonoGroup", &bench::monoGroup); }
