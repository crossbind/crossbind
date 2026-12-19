#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBBranch;

void crossbind_extension_branch(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "branch", {"initialize", "handleUrl", "setIdentity", "logout"}, CBBranch);
}
