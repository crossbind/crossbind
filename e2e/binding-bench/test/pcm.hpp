namespace bench {
inline unsigned char *bytes(const crossbind::PointerHandle &p, int size, bool writable = false) {
    auto *data = crossbind::ownedBufferData(p, "benchMedia", size);
    if (writable) crossbind::checkWritable(p, "benchMedia");
    return data;
}

inline void mono(crossbind::PointerHandle input, crossbind::PointerHandle output, int frames) {
    if (frames <= 0 || frames > 48000 || input == output)
        throw std::invalid_argument("invalid clip");
    const auto *src = bytes(input, frames * 4);
    auto *dst = bytes(output, frames * 2, true);
    mix(src, dst, frames);
}
}
EMSCRIPTEN_BINDINGS(BenchAudio) { emscripten::function("benchMono", &bench::mono); }
