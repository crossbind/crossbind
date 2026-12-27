#pragma once

#include <functional>
#include <memory>
#include <string>

namespace crossbind::xr {
struct Scene;

struct Options {
    bool handTracking = false;
    bool passthrough = false;
    void* vm = nullptr;
    void* activity = nullptr;
    std::string files;
};

struct Callbacks {
    std::function<bool()> stopped;
    std::function<std::shared_ptr<const Scene>()> scene;
    std::function<void()> started;
    std::function<void(std::string)> select;
};

// Owns the XR and GL objects for the duration of the render thread. The caller keeps
// the Activity alive on Android and reports an exception as a failed session.
bool hasHeadset(const Options& options);
void runSession(const Options& options, const Callbacks& callbacks);
} // namespace crossbind::xr
