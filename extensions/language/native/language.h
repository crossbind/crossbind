#pragma once

// The system's own setting of the app's language. Each hands done { preferred, chosen }: the languages its user prefers,
// the first first, and the one set for this app, or "". On Windows and Linux, which have no such setting, neither.
#include "crossbind/extension.h"

#include <functional>
#include <optional>
#include <string>

namespace crossbind::language {

using Done = std::function<void(std::optional<std::string> failure, Value setting)>;

void read(Done done);
// "" leaves the language to the system.
void choose(std::string code, Done done);

}  // namespace crossbind::language
