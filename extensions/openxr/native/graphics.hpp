#pragma once

#if defined(__ANDROID__)
#define XR_USE_PLATFORM_ANDROID
#endif

#define XR_NO_PROTOTYPES
#if defined(XR_USE_PLATFORM_ANDROID)
#include "gl.hpp"
#include <EGL/egl.h>
#include <jni.h>
#define XR_USE_GRAPHICS_API_OPENGL_ES
#elif defined(_WIN32)
#include "gl.hpp"
#define XR_USE_PLATFORM_WIN32
#define XR_USE_GRAPHICS_API_OPENGL
#endif
#include "openxr/openxr.h"
#include "openxr/openxr_platform.h"

#include <cstdint>
#include <memory>
#include <string>
#include <vector>

namespace crossbind::xr {

#if defined(XR_USE_PLATFORM_ANDROID)
using SwapchainImage = XrSwapchainImageOpenGLESKHR;
inline constexpr auto SWAPCHAIN_IMAGE_TYPE = XR_TYPE_SWAPCHAIN_IMAGE_OPENGL_ES_KHR;
inline constexpr auto graphicsExtension = XR_KHR_OPENGL_ES_ENABLE_EXTENSION_NAME;
#else
using SwapchainImage = XrSwapchainImageOpenGLKHR;
inline constexpr auto SWAPCHAIN_IMAGE_TYPE = XR_TYPE_SWAPCHAIN_IMAGE_OPENGL_KHR;
inline constexpr auto graphicsExtension = XR_KHR_OPENGL_ENABLE_EXTENSION_NAME;
#endif

// Remains loaded until all OpenXR objects on this session's thread are gone.
class Loader {
public:
    explicit Loader(const std::string &files);
    ~Loader();
    Loader(const Loader &) = delete;
    Loader &operator=(const Loader &) = delete;

    PFN_xrGetInstanceProcAddr get = nullptr;

private:
    void *library = nullptr;
};

// Owns a current GL context on the session thread, independent of the app's
// WebView. The session must release its swapchains and binding before teardown.
class Graphics {
public:
    Graphics(XrInstance instance, XrSystemId system, PFN_xrGetInstanceProcAddr get);
    ~Graphics();

    static constexpr const char *extension() { return graphicsExtension; }
    const void *binding() const;
    int64_t format(const std::vector<int64_t> &supported) const;
    void bind(uint32_t image, uint32_t width, uint32_t height);
    void unbind();

private:
    struct State;
    std::unique_ptr<State> state;
};

}  // namespace crossbind::xr
