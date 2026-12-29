#include "page_list.h"

#include "version.h"

#include <algorithm>
#include <set>
#include <stdexcept>
#include <string_view>

namespace crossbind::updater {
namespace {

constexpr size_t HASH_LENGTH = 64;
constexpr size_t MAX_SIZE_DIGITS = 9;

[[noreturn]] void refuse(const std::string &why) { throw std::runtime_error("crossbind: the app does not take the update of its page: " + why); }

// The text up to the next end of a line, which it leaves behind.
std::string_view nextLine(std::string_view &text) {
    const size_t end = text.find('\n');
    if (end == std::string_view::npos) refuse("its list is cut short");
    const std::string_view line = text.substr(0, end);
    text.remove_prefix(end + 1);
    return line;
}

bool isHash(std::string_view text) {
    return text.size() == HASH_LENGTH && std::all_of(text.begin(), text.end(), [](char c) { return (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f'); });
}

bool isSize(std::string_view text) {
    return !text.empty() && text.size() <= MAX_SIZE_DIGITS && std::all_of(text.begin(), text.end(), [](char c) { return c >= '0' && c <= '9'; });
}

bool isPath(std::string_view path) {
    for (const char c : path) {
        if (static_cast<unsigned char>(c) < 0x20 || c == 0x7f || c == '\\' || c == ':') return false;
    }
    for (size_t at = 0; at <= path.size();) {
        const std::string_view part = path.substr(at, path.find('/', at) - at);
        if (part.empty() || part == "." || part == "..") return false;
        at += part.size() + 1;
    }
    return true;
}

PageFile fileOf(std::string_view line) {
    const size_t first = line.find(' ');
    const size_t second = first == std::string_view::npos ? first : line.find(' ', first + 1);
    if (second == std::string_view::npos) refuse("its list has a line that names no file");
    const std::string_view hash = line.substr(0, first), size = line.substr(first + 1, second - first - 1), path = line.substr(second + 1);
    if (!isHash(hash) || !isSize(size) || !isPath(path)) refuse("its list has a line that names no file of a page");
    return {std::string(hash), std::stoull(std::string(size)), std::string(path)};
}

std::string lowerOf(std::string text) {
    for (char &c : text) {
        if (c >= 'A' && c <= 'Z') c = static_cast<char>(c - 'A' + 'a');
    }
    return text;
}

}  // namespace

bool hasHash(const PageFile &file, const std::string &sha512) { return sha512.compare(0, HASH_LENGTH, file.hash) == 0; }

PageList pageListOf(const std::string &text, const Key &key, const std::string &appId, const std::string &target) {
    static constexpr std::string_view SIGNATURE = "\nsignature ";
    const size_t end = text.rfind(SIGNATURE);
    if (end == std::string::npos || !text.ends_with('\n')) refuse("what its address answers is no list");
    std::string_view rest = std::string_view(text).substr(0, end + 1);
    const size_t signature = end + SIGNATURE.size();
    if (!isSigned(key, rest, text.substr(signature, text.size() - signature - 1))) refuse("the key of updater's publicKey did not sign it");
    if (nextLine(rest) != "crossbind page update") refuse("what its address answers is no list");
    if (nextLine(rest) != appId) refuse("it is another app's");
    if (nextLine(rest) != target) refuse("it is for another native part of the app");
    PageList list{std::string(nextLine(rest)), {}};
    if (!isVersion(list.version)) refuse("it has no version");
    std::set<std::string> names;
    std::uintmax_t size = 0;
    while (!rest.empty()) {
        list.files.push_back(fileOf(nextLine(rest)));
        const PageFile &file = list.files.back();
        if (!names.insert(lowerOf(file.path)).second) refuse("its list names " + file.path + " twice");
        size += file.size;
        if (size > MAX_PAGE_SIZE) refuse("it is over " + std::to_string(MAX_PAGE_SIZE) + " bytes");
    }
    if (!names.contains("index.html")) refuse("it has no index.html");
    return list;
}

}  // namespace crossbind::updater
