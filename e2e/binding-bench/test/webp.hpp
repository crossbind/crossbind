#include <webp/decode.h>
#include <webp/encode.h>

// Compiled alongside pcm.hpp so both targets check the actual buffer capacity.
namespace bench {
inline int rgbaSize(int width, int height) {
    if (width < 1 || width > 2048 || height < 1 || height > 2048)
        throw std::invalid_argument("invalid image dimensions");
    return width * height * 4;
}

inline int encode(crossbind::PointerHandle input, crossbind::PointerHandle output, int width, int height, int limit) {
    if (limit < 1 || input == output) throw std::invalid_argument("invalid output");
    auto *dst = bytes(output, limit, true);
    const auto *src = bytes(input, rgbaSize(width, height));
    uint8_t *encoded = nullptr;
    const auto length = WebPEncodeLosslessRGBA(src, width, height, 4 * width, &encoded);
    if (!length || length > static_cast<size_t>(limit)) {
        WebPFree(encoded);
        throw std::runtime_error("WebP encode failed");
    }
    std::memcpy(dst, encoded, length);
    WebPFree(encoded);
    return static_cast<int>(length);
}

inline void decode(crossbind::PointerHandle input, crossbind::PointerHandle output, int length, int width, int height) {
    if (length < 1 || input == output) throw std::invalid_argument("invalid input");
    const auto capacity = rgbaSize(width, height);
    const auto *src = bytes(input, length);
    auto *dst = bytes(output, capacity, true);
    int w = 0, h = 0;
    if (!WebPGetInfo(src, length, &w, &h) || w != width || h != height ||
        !WebPDecodeRGBAInto(src, length, dst, capacity, 4 * width))
        throw std::runtime_error("WebP decode failed");
}
}
EMSCRIPTEN_BINDINGS(BenchWebP) {
    emscripten::function("benchEncode", &bench::encode);
    emscripten::function("benchDecode", &bench::decode);
    emscripten::function("benchDecoderVersion", &WebPGetDecoderVersion);
}
