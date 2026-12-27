#include <crossbind/godot.hpp>

#include <cstdlib>
#include <cstring>
#include <filesystem>
#include <string>
#include <system_error>

#include <godot_cpp/classes/dir_access.hpp>
#include <godot_cpp/classes/file_access.hpp>
#include <godot_cpp/classes/os.hpp>
#include <godot_cpp/classes/project_settings.hpp>
#include <godot_cpp/variant/utility_functions.hpp>

#include "data.hpp"

using namespace godot;

namespace {

// res:// is no real path in an export, so the libraries read their data from a copy in user://.
const char *const DATA_FROM = "res://addons/crossbind/bin/data/";
const char *const DATA_TO = "user://crossbind/data/";
const char *const DATA_PATH = "_CROSSBIND_DATA_PATH_";

std::string real_path(const String &p_path) {
    return ProjectSettings::get_singleton()->globalize_path(p_path).utf8().get_data();
}

String copy_data(const String &p_folder) {
    for (const crossbind_godot::DataFile *file = crossbind_godot::DATA_FILES; file->path; file++) {
        const String from = DATA_FROM + String::utf8(file->path);
        const String to = p_folder + String::utf8(file->path);
        const PackedByteArray bytes = FileAccess::get_file_as_bytes(from);
        // The folder holds the latest build's data, which a library built before it does not list.
        if (bytes.size() != file->size || FileAccess::get_sha256(from) != String(file->sha256)) {
            return from + String(" is not the file this library was built with: build the game again");
        }
        DirAccess::make_dir_recursive_absolute(to.get_base_dir());
        Ref<FileAccess> written = FileAccess::open(to, FileAccess::WRITE);
        if (written.is_null()) {
            return "cannot write " + to;
        }
        written->store_buffer(bytes);
        const bool is_stored = written->get_error() == OK;
        written->close();
        if (!is_stored || FileAccess::get_sha256(to) != String(file->sha256)) {
            return "cannot write " + to;
        }
    }
    return "";
}

// A folder named by the hash is complete: the copy goes to one of the process's own, then is renamed, and where another
// process renamed its copy first, that one is kept.
String set_up_data(const String &p_folder) {
    if (DirAccess::dir_exists_absolute(p_folder)) {
        return "";
    }
    const String partial = p_folder + String("-") + String::num_int64(OS::get_singleton()->get_process_id());
    String error = copy_data(partial + String("/"));
    if (error.is_empty() && DirAccess::rename_absolute(partial, p_folder) != OK && !DirAccess::dir_exists_absolute(p_folder)) {
        error = "cannot rename " + partial;
    }
    std::error_code ignored;
    std::filesystem::remove_all(real_path(partial), ignored);
    return error;
}

// Every other data, and what a stopped copy of it left; never this hash's, as another process may be copying it. Without
// data, every copy goes.
void remove_older_data(const String &p_hash) {
    if (!DirAccess::dir_exists_absolute(DATA_TO)) {
        return;
    }
    const PackedStringArray folders = DirAccess::get_directories_at(DATA_TO);
    for (int64_t i = 0; i < folders.size(); i++) {
        if (!p_hash.is_empty() && folders[i].begins_with(p_hash)) {
            continue;
        }
        const String folder = DATA_TO + folders[i];
        std::error_code error;
        std::filesystem::remove_all(real_path(folder), error);
        if (error) {
            UtilityFunctions::push_warning("crossbind: cannot delete ", folder, ": ", String::utf8(error.message().c_str()));
        }
    }
}

// A variable the process already has is kept, as the other runtimes keep it, but for one that points into the data folder:
// an earlier load set it, and the editor reloads the library in the same process.
void set_env(const std::string &p_data) {
    const std::string root = real_path(DATA_TO);
    for (const crossbind_godot::EnvValue *env = crossbind_godot::ENV_VALUES; env->name; env++) {
        std::string value = env->value;
        const size_t at = value.find(DATA_PATH);
        if (at != std::string::npos) {
            value.replace(at, std::strlen(DATA_PATH), p_data);
        }
        const char *had = std::getenv(env->name);
        if (had && std::string(had).rfind(root, 0) != 0) {
            continue;
        }
#ifdef _WIN32
        _putenv_s(env->name, value.c_str());
#else
        setenv(env->name, value.c_str(), 1);
#endif
    }
}

void set_up() {
    std::string data;
    if (crossbind_godot::DATA_FILES->path) {
        const String folder = DATA_TO + String(crossbind_godot::DATA_HASH);
        const String error = set_up_data(folder);
        if (!error.is_empty()) {
            UtilityFunctions::push_error("crossbind: the libraries' data is not in place: ", error);
        }
        data = real_path(folder);
    }
    remove_older_data(crossbind_godot::DATA_HASH);
    set_env(data);
}

// godot-cpp binds Godot's classes in init(), so the data is set up here, before the project's code runs.
void initialize(ModuleInitializationLevel p_level) {
    if (p_level == MODULE_INITIALIZATION_LEVEL_SCENE) {
        set_up();
    }
    crossbind_initialize(p_level);
}

void uninitialize(ModuleInitializationLevel p_level) {
    crossbind_uninitialize(p_level);
}

} // namespace

extern "C" GDExtensionBool GDE_EXPORT crossbind_init(GDExtensionInterfaceGetProcAddress p_get_proc_address,
        GDExtensionClassLibraryPtr p_library, GDExtensionInitialization *r_initialization) {
    GDExtensionBinding::InitObject init(p_get_proc_address, p_library, r_initialization);
    init.register_initializer(initialize);
    init.register_terminator(uninitialize);
    // Godot reloads no extension that starts below SCENE (gdextension_manager.cpp, LOAD_STATUS_NEEDS_RESTART).
    init.set_minimum_library_initialization_level(MODULE_INITIALIZATION_LEVEL_SCENE);
    return init.init();
}
