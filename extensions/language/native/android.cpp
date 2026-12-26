#include "language.h"

#include <utility>

namespace crossbind::language {

void read(Done done) { android::callJava("language", "read", {}, std::move(done)); }

void choose(std::string code, Done done) { android::callJava("language", "choose", {{"language", std::move(code)}}, std::move(done)); }

}  // namespace crossbind::language
