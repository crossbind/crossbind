#pragma once

#include "scene.hpp"

#include <functional>
#include <memory>
#include <string>

namespace crossbind::xr {

struct Options {
    bool handTracking = false;
    bool passthrough = false;
    void* vm = nullptr;
    void* activity = nullptr;
    std::string files;
    std::vector<Panel> panels;
};

struct Callbacks {
    std::function<bool()> stopped;
    std::function<std::shared_ptr<const Scene>()> scene;
    std::function<void(bool compositionLayers)> started;
    std::function<void(std::string)> select;
    // Each frame the headset shows, by its display time in milliseconds.
    std::function<void(double)> frame;
};

// Owns the XR and GL objects for the duration of the render thread. The caller keeps
// the Activity alive on Android and reports an exception as a failed session.
bool hasHeadset(const Options& options);
void runSession(const Options& options, const Callbacks& callbacks);
} // namespace crossbind::xr
