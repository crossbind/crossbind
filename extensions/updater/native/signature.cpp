#include "signature.h"

#include "monocypher/monocypher-ed25519.h"

#include <fstream>
#include <optional>
#include <stdexcept>

namespace crossbind::updater {
namespace {

constexpr size_t KEY_SIZE = 32;
constexpr size_t SIGNATURE_SIZE = 64;
constexpr size_t HASH_SIZE = 64;
constexpr size_t READ_CHUNK = 64 * 1024;

// The bytes of base64 text, or nothing when base64 writes them otherwise: in groups of four, padded, with no bit past the
// last byte.
std::optional<std::vector<uint8_t>> fromBase64(const std::string &text) {
    static constexpr std::string_view ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    if (text.size() % 4 != 0) return std::nullopt;
    const size_t padding = text.ends_with("==") ? 2 : text.ends_with('=') ? 1 : 0;
    std::vector<uint8_t> bytes;
    uint32_t bits = 0;
    int held = 0;
    for (const char c : std::string_view(text).substr(0, text.size() - padding)) {
        const size_t value = ALPHABET.find(c);
        if (value == std::string_view::npos) return std::nullopt;
        bits = bits << 6 | static_cast<uint32_t>(value);
        held += 6;
        if (held >= 8) {
            held -= 8;
            bytes.push_back(static_cast<uint8_t>(bits >> held));
            bits &= (1u << held) - 1;
        }
    }
    if (bits != 0) return std::nullopt;
    return bytes;
}

const uint8_t *bytesOf(std::string_view text) { return reinterpret_cast<const uint8_t *>(text.data()); }

std::string hexOf(crypto_sha512_ctx &context) {
    static constexpr const char *DIGITS = "0123456789abcdef";
    uint8_t hash[HASH_SIZE];
    crypto_sha512_final(&context, hash);
    std::string hex;
    for (const uint8_t byte : hash) hex += {DIGITS[byte >> 4], DIGITS[byte & 15]};
    return hex;
}

}  // namespace

Key keyOf(const std::string &base64) {
    std::optional<Key> key = fromBase64(base64);
    if (!key || key->size() != KEY_SIZE) throw std::runtime_error("crossbind: the updater's options are not those crossbind's build gives it");
    return std::move(*key);
}

bool isSigned(const Key &key, std::string_view text, const std::string &signature) {
    const std::optional<std::vector<uint8_t>> bytes = fromBase64(signature);
    return bytes && bytes->size() == SIGNATURE_SIZE && crypto_ed25519_check(bytes->data(), key.data(), bytesOf(text), text.size()) == 0;
}

std::string sha512OfFile(const std::filesystem::path &file) {
    std::ifstream in(file, std::ios::binary);
    crypto_sha512_ctx context;
    crypto_sha512_init(&context);
    std::vector<char> chunk(READ_CHUNK);
    while (in.read(chunk.data(), static_cast<std::streamsize>(chunk.size())) || in.gcount() > 0) {
        crypto_sha512_update(&context, reinterpret_cast<const uint8_t *>(chunk.data()), static_cast<size_t>(in.gcount()));
    }
    if (!in.eof()) {
        const std::u8string name = file.u8string();
        throw std::runtime_error("crossbind: cannot read the update " + std::string(name.begin(), name.end()));
    }
    return hexOf(context);
}

std::string sha512Of(std::string_view bytes) {
    crypto_sha512_ctx context;
    crypto_sha512_init(&context);
    crypto_sha512_update(&context, bytesOf(bytes), bytes.size());
    return hexOf(context);
}

}  // namespace crossbind::updater
