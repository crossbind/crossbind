#pragma once

// Versions as semver orders them: three numbers, then a prerelease's identifiers. Build metadata does not count.
#include <string>

namespace crossbind::updater {

// A letter, a digit or a dash, in ASCII alone, whatever locale GTK sets.
bool isWordChar(char c);
bool isVersion(const std::string &text);
// Whether a comes after b, both versions.
bool isNewer(const std::string &a, const std::string &b);

}  // namespace crossbind::updater
