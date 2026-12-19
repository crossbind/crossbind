#pragma once

#include <cstdint>

// The build writes these for its machine: the libraries' data, each file by its path in the data folder, and the
// environment they read.
namespace crossbind_godot {

struct DataFile {
    const char *path;
    int64_t size;
    const char *sha256;
};

struct EnvValue {
    const char *name;
    const char *value;
};

// Names the folder the data is copied to; empty without data.
extern const char *const DATA_HASH;
// Each list ends with an entry whose first field is null.
extern const DataFile DATA_FILES[];
extern const EnvValue ENV_VALUES[];

} // namespace crossbind_godot
