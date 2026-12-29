#pragma once

#include <filesystem>

namespace crossbind::updater {

#ifdef __APPLE__
// What can be fetched again is no part of the user's iCloud or Time Machine backup.
void keepOutOfBackups(const std::filesystem::path &folder);
#endif

}  // namespace crossbind::updater
