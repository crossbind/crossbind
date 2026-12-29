#pragma once

// The signed list of an update of the app's page, as `crossbind updater build` writes it: the app and the native part it
// is for, its version, and each file of the page with the hash it is fetched by.
#include "signature.h"

#include <cstdint>
#include <string>
#include <vector>

namespace crossbind::updater {

constexpr std::uintmax_t MAX_LIST_SIZE = 1024 * 1024;
constexpr std::uintmax_t MAX_PAGE_SIZE = 256 * 1024 * 1024;

struct PageFile {
    // The first 64 hex digits of its SHA-512, which is its name on the server as well.
    std::string hash;
    std::uintmax_t size;
    // Its place in the page, with "/" between folders, which leads out of no folder.
    std::string path;
};

struct PageList {
    std::string version;
    std::vector<PageFile> files;
};

bool hasHash(const PageFile &file, const std::string &sha512);
// Reads nothing of a text the key did not sign. Throws why the app cannot take it: target is the app's platform and
// native part, as ios-3fa9c2e1b07d4412.
PageList pageListOf(const std::string &text, const Key &key, const std::string &appId, const std::string &target);

}  // namespace crossbind::updater
