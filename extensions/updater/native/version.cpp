#include "version.h"

#include <algorithm>
#include <optional>
#include <vector>

namespace crossbind::updater {
namespace {

struct Version {
    std::vector<std::string> numbers;
    std::vector<std::string> prerelease;
};

bool isDigit(char c) { return c >= '0' && c <= '9'; }
bool isNumber(const std::string &part) { return !part.empty() && std::all_of(part.begin(), part.end(), isDigit); }
bool isIdentifier(const std::string &part) { return !part.empty() && std::all_of(part.begin(), part.end(), isWordChar); }

std::vector<std::string> split(const std::string &text, char separator) {
    std::vector<std::string> parts;
    size_t start = 0;
    for (size_t end = text.find(separator); end != std::string::npos; end = text.find(separator, start)) {
        parts.push_back(text.substr(start, end - start));
        start = end + 1;
    }
    parts.push_back(text.substr(start));
    return parts;
}

std::optional<Version> versionOf(const std::string &text) {
    const size_t plus = text.find('+');
    const std::string release = text.substr(0, plus);
    const size_t dash = release.find('-');
    const std::vector<std::string> numbers = split(release.substr(0, dash), '.');
    const std::vector<std::string> prerelease = dash == std::string::npos ? std::vector<std::string>() : split(release.substr(dash + 1), '.');
    const std::vector<std::string> build = plus == std::string::npos ? std::vector<std::string>() : split(text.substr(plus + 1), '.');
    const bool isValid = numbers.size() == 3 && std::all_of(numbers.begin(), numbers.end(), isNumber) &&
                         std::all_of(prerelease.begin(), prerelease.end(), isIdentifier) &&
                         std::all_of(build.begin(), build.end(), isIdentifier);
    return isValid ? std::optional<Version>(Version{numbers, prerelease}) : std::nullopt;
}

// Below, at or above zero as a sorts before, with or after b: numbers by their value and before words, words in ASCII
// order.
int compare(const std::string &a, const std::string &b) {
    if (isNumber(a) != isNumber(b)) return isNumber(a) ? -1 : 1;
    if (!isNumber(a)) return a.compare(b);
    const std::string x = a.substr(std::min(a.find_first_not_of('0'), a.size()));
    const std::string y = b.substr(std::min(b.find_first_not_of('0'), b.size()));
    if (x.size() != y.size()) return x.size() < y.size() ? -1 : 1;
    return x.compare(y);
}

bool isNewer(const Version &a, const Version &b) {
    for (size_t i = 0; i < a.numbers.size(); i += 1) {
        if (const int order = compare(a.numbers[i], b.numbers[i])) return order > 0;
    }
    // A release comes after its prereleases.
    if (a.prerelease.empty() || b.prerelease.empty()) return a.prerelease.empty() && !b.prerelease.empty();
    for (size_t i = 0; i < std::min(a.prerelease.size(), b.prerelease.size()); i += 1) {
        if (const int order = compare(a.prerelease[i], b.prerelease[i])) return order > 0;
    }
    return a.prerelease.size() > b.prerelease.size();
}

}  // namespace

bool isWordChar(char c) { return isDigit(c) || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '-'; }

bool isVersion(const std::string &text) { return versionOf(text).has_value(); }

bool isNewer(const std::string &a, const std::string &b) { return isNewer(versionOf(a).value(), versionOf(b).value()); }

}  // namespace crossbind::updater
