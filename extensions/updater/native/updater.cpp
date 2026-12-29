// A desktop app's updates. The manifest at updater's url names the newest version, its file beside the manifest and
// the signature the key of updater's publicKey checks, as `crossbind build` writes them with the key in
// CROSSBIND_UPDATER_PRIVATE_KEY. The file downloads into the app's cache folder and, once its signature holds, takes
// the app's place: a macOS or Linux app is swapped for the one the file unpacks, and a Windows app's setup program
// installs it once the app has quit. The app then opens anew. A desktop app that lists updater() alone has the
// extension, whose options its build gives: updater's, with the app's version and id.
#include "crossbind/app.h"
#include "crossbind/extension.h"
#include "signature.h"
#include "updater.h"
#include "version.h"

#include <algorithm>
#include <cerrno>
#include <cstring>
#include <fstream>
#include <iterator>
#include <map>
#include <mutex>
#include <optional>
#include <stdexcept>
#include <string>
#include <string_view>
#include <vector>

#ifndef _WIN32
#include <fcntl.h>
#include <spawn.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

#include <cstdlib>

extern char **environ;
#endif

namespace crossbind::updater {
namespace {

namespace fs = std::filesystem;

// What the build signed the update for.
#if defined(__APPLE__)
constexpr const char *PLATFORM = "darwin";
#elif defined(_WIN32)
constexpr const char *PLATFORM = "win32";
#else
constexpr const char *PLATFORM = "linux";
#endif
#if defined(__aarch64__) || defined(_M_ARM64)
constexpr const char *ARCH = "arm64";
#else
constexpr const char *ARCH = "x64";
#endif
constexpr size_t SIGNATURE_SIZE = 64;
constexpr size_t SIGNATURE_TEXT_SIZE = (SIGNATURE_SIZE + 2) / 3 * 4;
// A manifest is three short fields; a server that sends more, or an update past what any app weighs, fills the disk.
constexpr std::uintmax_t MAX_MANIFEST_SIZE = 64 * 1024;
constexpr std::uintmax_t MAX_UPDATE_SIZE = std::uintmax_t{2} << 30;

// A check and an install download into the same folder, so one runs at a time and another fails meanwhile.
std::mutex updating;

// updater's options as the build gives them: the address of the manifest for this app's platform and architecture,
// the key that signs the app's updates, and the app's version and id, which a signature covers.
struct Updater {
    std::string manifestUrl;
    Key key;
    std::string version;
    std::string id;
};

struct Manifest {
    std::string version;
    std::string file;
    std::string signature;
};

struct NoManifest {};

bool isSpace(char c) { return c == ' ' || c == '\t' || c == '\n' || c == '\r'; }

// The file a manifest names beside it: characters an address carries as they are, and no leading dot.
bool isFileName(const std::string &name) {
    return !name.empty() && name[0] != '.' &&
           std::all_of(name.begin(), name.end(), [](char c) { return isWordChar(c) || c == '.' || c == '_' || c == '~'; });
}

// The string fields of the JSON object a manifest is, which holds no other value and no escape.
std::map<std::string, std::string> fieldsOf(const std::string &text) {
    size_t at = 0;
    const auto skipSpace = [&] {
        while (at < text.size() && isSpace(text[at])) at += 1;
    };
    const auto skip = [&](char c) {
        skipSpace();
        if (at == text.size() || text[at] != c) return false;
        at += 1;
        return true;
    };
    const auto expect = [&](char c) {
        if (!skip(c)) throw NoManifest();
    };
    const auto string = [&] {
        expect('"');
        const size_t end = text.find('"', at);
        if (end == std::string::npos || text.find('\\', at) < end) throw NoManifest();
        std::string value = text.substr(at, end - at);
        at = end + 1;
        return value;
    };
    std::map<std::string, std::string> fields;
    expect('{');
    do {
        std::string key = string();
        expect(':');
        fields[std::move(key)] = string();
    } while (skip(','));
    expect('}');
    skipSpace();
    if (at != text.size()) throw NoManifest();
    return fields;
}

std::string replaced(std::string text, const std::string &from, const std::string &to) {
    for (size_t at = text.find(from); at != std::string::npos; at = text.find(from, at + to.size())) text.replace(at, from.size(), to);
    return text;
}

Updater updaterOf(const Value &options) {
    const std::string version = options["version"].asString();
    if (!isVersion(version)) throw std::runtime_error("crossbind: the updater's options are not those crossbind's build gives it");
    return {replaced(replaced(options["url"].asString(), "{platform}", PLATFORM), "{arch}", ARCH), keyOf(options["publicKey"].asString()), version, options["id"].asString()};
}

// The update's file is beside its manifest.
std::string fileUrl(const std::string &manifest, const std::string &file) {
    const std::string address = manifest.substr(0, manifest.find_first_of("?#"));
    return address.substr(0, address.rfind('/') + 1) + file;
}

fs::path pathOf(const std::string &text) { return fs::path(std::u8string(text.begin(), text.end())); }

std::unique_lock<std::mutex> lockUpdates() {
    std::unique_lock<std::mutex> lock(updating, std::try_to_lock);
    if (!lock.owns_lock()) throw std::runtime_error("crossbind: the app is checking for or installing an update already");
    return lock;
}

// Emptied each time, so that no download outlives the next check; a setup program that still runs keeps its file.
fs::path updateFolder() {
    const fs::path folder = pathOf(app::paths().cache) / "update";
    std::error_code ignored;
    fs::remove_all(folder, ignored);
    fs::create_directories(folder);
    return folder;
}

Manifest fetchManifest(const Updater &updater, const fs::path &folder) {
    const fs::path file = folder / "manifest.json";
    download(updater.manifestUrl, file, MAX_MANIFEST_SIZE);
    try {
        std::ifstream in(file, std::ios::binary);
        std::map<std::string, std::string> fields = fieldsOf(std::string(std::istreambuf_iterator<char>(in), std::istreambuf_iterator<char>()));
        const Manifest manifest{fields["version"], fields["file"], fields["signature"]};
        if (!isVersion(manifest.version) || !isFileName(manifest.file) || manifest.signature.size() != SIGNATURE_TEXT_SIZE) throw NoManifest();
        return manifest;
    } catch (const NoManifest &) {
        throw std::runtime_error("crossbind: " + updater.manifestUrl + " is no update manifest, as `crossbind build` writes beside an app's update");
    }
}

// The update the manifest offers when its version is newer than this app's.
std::optional<Manifest> newerUpdate(const Updater &updater, const fs::path &folder) {
    const Manifest manifest = fetchManifest(updater, folder);
    if (!isNewer(manifest.version, updater.version)) return std::nullopt;
    return manifest;
}

// The signature covers the app's id, its platform and architecture, the version and the file's SHA-512, as the build
// signed them, so that no update passes for another app's, platform's or version's.
void verify(const Updater &updater, const Manifest &manifest, const fs::path &file) {
    const std::string text = "crossbind update\n" + updater.id + "\n" + PLATFORM + "-" + ARCH + "\n" + manifest.version + "\n" + sha512OfFile(file) + "\n";
    if (!isSigned(updater.key, text, manifest.signature)) {
        throw std::runtime_error("crossbind: the update to " + manifest.version +
                                 " is not signed with the key of updater's publicKey, so the app does not install it");
    }
}

#ifndef _WIN32

#ifdef __APPLE__
constexpr const char *READ_ONLY_HINT = "The app updates in a folder its user can change: one opened from its disk image, or from where it was "
                                       "downloaded to, updates once it is moved to Applications.";
#else
constexpr const char *READ_ONLY_HINT = "The app updates in a folder its user can change: one installed from its Debian package updates with the "
                                       "package manager.";
#endif

[[noreturn]] void cannotInstall(const std::string &why) { throw std::runtime_error("crossbind: cannot install the update: " + why); }

// The child's id, or -1 with errno saying why there is none.
pid_t spawn(const std::vector<std::string> &command) {
    std::vector<char *> argv;
    for (const auto &arg : command) argv.push_back(const_cast<char *>(arg.c_str()));
    argv.push_back(nullptr);
    pid_t child = 0;
    if (const int error = posix_spawn(&child, argv[0], nullptr, nullptr, argv.data(), environ)) {
        errno = error;
        return -1;
    }
    return child;
}

bool runs(const std::vector<std::string> &command) {
    const pid_t child = spawn(command);
    if (child < 0) return false;
    int status = 0;
    pid_t waited = 0;
    do {
        waited = waitpid(child, &status, 0);
    } while (waited < 0 && errno == EINTR);
    return waited == child && WIFEXITED(status) && WEXITSTATUS(status) == 0;
}

// The one folder an update unpacks to, or none.
fs::path unpackedApp(const fs::path &staging) {
    std::vector<fs::path> entries;
    for (const auto &entry : fs::directory_iterator(staging)) entries.push_back(entry.path());
    return entries.size() == 1 && fs::is_directory(fs::symlink_status(entries[0])) ? entries[0] : fs::path();
}

// Trades the two places at once, so that no moment leaves the app missing.
bool swapped(const fs::path &a, const fs::path &b) {
#ifdef __APPLE__
    return renamex_np(a.c_str(), b.c_str(), RENAME_SWAP) == 0;
#else
    return renameat2(AT_FDCWD, a.c_str(), AT_FDCWD, b.c_str(), RENAME_EXCHANGE) == 0;
#endif
}

// Puts the app the update unpacks in place of this one. The update unpacks beside the app, on the same disk, whose file
// system swaps the two.
void replaceApp(const fs::path &update) {
#ifdef __APPLE__
    // A macOS app is its bundle, which ditto unpacks with its signature and Apple's ticket.
    const fs::path app = bundlePath();
    const fs::path marker = fs::path("Contents") / "Info.plist";
    const std::vector<std::string> unpack = {"/usr/bin/ditto", "-x", "-k", update.string()};
#else
    // A Linux app is a folder, which tar unpacks as this user's.
    const fs::path executable = fs::read_symlink("/proc/self/exe");
    const fs::path app = executable.parent_path();
    const fs::path marker = executable.filename();
    const std::vector<std::string> unpack = {"/bin/tar", "--no-same-owner", "-xzf", update.string(), "-C"};
#endif
    std::string staging = (app.parent_path() / ".crossbind-update-XXXXXX").string();
    if (!mkdtemp(staging.data())) cannotInstall(app.parent_path().string() + ": " + std::strerror(errno) + ". " + READ_ONLY_HINT);
    std::error_code ignored;
    try {
        std::vector<std::string> command = unpack;
        command.push_back(staging);
        if (!runs(command)) cannotInstall(command[0] + " cannot unpack " + update.string());
        const fs::path unpacked = unpackedApp(staging);
        if (unpacked.empty() || !fs::exists(unpacked / marker)) cannotInstall(update.string() + " holds no app");
        checkSigner(unpacked);
        if (!swapped(unpacked, app)) cannotInstall(app.parent_path().string() + " cannot swap the app for its update: " + std::strerror(errno));
    } catch (...) {
        fs::remove_all(staging, ignored);
        throw;
    }
    // The old app is where the update was unpacked.
    fs::remove_all(staging, ignored);
}

#endif

// A Windows app from its MSIX package, which Windows updates as the Store or its developer gives it a newer package.
void refusePackaged() {
#ifdef _WIN32
    if (isPackaged()) {
        throw std::runtime_error("crossbind: this app does not update itself: a Windows app installed from its MSIX package updates through the Microsoft Store, "
                                 "or as a newer package of it is installed");
    }
#endif
}

// The version the manifest offers when it is newer than this app's.
std::optional<std::string> check(const Updater &updater) {
    refusePackaged();
    const std::unique_lock<std::mutex> lock = lockUpdates();
    const std::optional<Manifest> manifest = newerUpdate(updater, updateFolder());
    return manifest ? std::optional<std::string>(manifest->version) : std::nullopt;
}

// Installs the newer version, then quits the app, which opens anew: a macOS or Linux app once it has quit, a Windows one
// from its setup program.
void install(const Updater &updater) {
#ifdef CROSSBIND_APP_DEV
    // CROSSBIND_APP_DEV marks a debug host, as `crossbind app dev` builds, whose app its dev server opened; app.relaunch()
    // refuses it as well.
    throw std::runtime_error("crossbind: a development session does not install an update, which would take the place of the app its dev "
                             "server opened: the built app does");
#endif
    refusePackaged();
    const std::unique_lock<std::mutex> lock = lockUpdates();
    const fs::path folder = updateFolder();
    const std::optional<Manifest> manifest = newerUpdate(updater, folder);
    if (!manifest) {
        throw std::runtime_error("crossbind: the app is up to date: " + updater.manifestUrl + " offers no version newer than " + updater.version);
    }
    const fs::path file = folder / manifest->file;
    try {
        download(fileUrl(updater.manifestUrl, manifest->file), file, MAX_UPDATE_SIZE);
        verify(updater, *manifest, file);
#ifdef _WIN32
        checkSigner(file);
        runSetup(file);
#else
        replaceApp(file);
#endif
    } catch (...) {
        std::error_code ignored;
        fs::remove(file, ignored);
        throw;
    }
#ifdef _WIN32
    app::quit();
#else
    std::error_code ignored;
    fs::remove(file, ignored);
    app::relaunch();
#endif
}

}  // namespace
}  // namespace crossbind::updater

void crossbind_extension_updater(crossbind::Registry &registry) {
    using namespace crossbind::updater;
    using crossbind::Call;
    using crossbind::Value;
    const Updater updater = updaterOf(registry.options());
    // The updater downloads, so its calls run on a thread of their own, which answers them.
    registry.function("updater.check", [updater](Call call) {
        crossbind::inBackground(std::move(call), [updater] {
            const std::optional<std::string> version = check(updater);
            return version ? Value(Value::Object{{"version", *version}}) : Value();
        });
    });
    // The app's page came with the app, so there is nothing to keep.
    registry.function("updater.ready", [](Call call) { call.resolve(); });
    registry.function("updater.install", [updater](Call call) {
        if (!call.options()["restart"].asBool(true)) {
            return call.reject("crossbind: a desktop app that updates as a whole opens anew at once: call updater.install() without restart: false");
        }
        crossbind::inBackground(std::move(call), [updater] {
            install(updater);
            return Value();
        });
    });
}
