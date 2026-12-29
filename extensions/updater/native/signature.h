#pragma once

// What crossbind's build signs an update with: SHA-512 of its files, and Ed25519 over the text that names them.
#include <cstdint>
#include <filesystem>
#include <string>
#include <string_view>
#include <vector>

namespace crossbind::updater {

using Key = std::vector<uint8_t>;

// updater's publicKey. Throws when the text is none.
Key keyOf(const std::string &base64);
// Whether the key signed the text, given the signature in base64.
bool isSigned(const Key &key, std::string_view text, const std::string &signature);
// In hex. Throws when the file cannot be read to its end.
std::string sha512OfFile(const std::filesystem::path &file);
std::string sha512Of(std::string_view bytes);

}  // namespace crossbind::updater
