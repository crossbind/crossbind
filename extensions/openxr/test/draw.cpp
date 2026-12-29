// Exercise the native graphics binding and renderer offscreen. Only the OpenXR
// runtime's requirements and swapchain ownership are simulated here.
#include "graphics.hpp"
#include "draw.hpp"

#include <array>
#include <cassert>
#include <cstring>
#include <stdexcept>

using namespace crossbind::xr;

static XrResult XRAPI_CALL requirements(XrInstance, XrSystemId, XrGraphicsRequirementsOpenGLESKHR *out) {
    assert(out->type == XR_TYPE_GRAPHICS_REQUIREMENTS_OPENGL_ES_KHR);
    out->minApiVersionSupported = XR_MAKE_VERSION(3, 0, 0);
    out->maxApiVersionSupported = XR_MAKE_VERSION(3, 2, 0);
    return XR_SUCCESS;
}

static XrResult XRAPI_CALL getProc(XrInstance, const char *name, PFN_xrVoidFunction *fn) {
    if (std::strcmp(name, "xrGetOpenGLESGraphicsRequirementsKHR")) return XR_ERROR_FUNCTION_UNSUPPORTED;
    *fn = reinterpret_cast<PFN_xrVoidFunction>(requirements);
    return XR_SUCCESS;
}

using Pixel = std::array<unsigned char, 4>;

static Pixel pixel(int x, int y) {
    Pixel color{};
    glReadPixels(x, y, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, color.data());
    assert(glGetError() == GL_NO_ERROR);
    return color;
}

int main() {
    Graphics graphics(XR_NULL_HANDLE, XR_NULL_SYSTEM_ID, getProc);
    const auto *binding = static_cast<const XrGraphicsBindingOpenGLESAndroidKHR *>(graphics.binding());
    assert(binding->type == XR_TYPE_GRAPHICS_BINDING_OPENGL_ES_ANDROID_KHR);
    assert(binding->context == eglGetCurrentContext());
    assert(graphics.format({GL_RGBA8, GL_SRGB8_ALPHA8}) == GL_SRGB8_ALPHA8);
    assert(graphics.format({GL_RGBA8}) == GL_RGBA8);
    try {
        graphics.format({GL_DEPTH_COMPONENT24});
        assert(false);
    } catch (const std::runtime_error &) {}

    Draw renderer;
    XrView view{};
    view.type = XR_TYPE_VIEW;
    view.pose.orientation.w = 1;
    view.fov = {-0.7854f, 0.7854f, 0.7854f, -0.7854f};
    auto cube = std::make_shared<Scene>();
    cube->background = "#0000ff";
    cube->objects.push_back({"red", "box", {0, 0, -2}, {}, {1, 1, 1}, "#ff0000", {}});
    auto labelled = std::make_shared<Scene>(*cube);
    // Draw the nearer label first. The box must only overwrite the glyph's holes.
    labelled->objects.insert(labelled->objects.begin(), {"label", "text", {0, 0, -1}, {}, {0.5f}, "#ffffff", "I"});

    GLuint textures[2]{};
    glGenTextures(2, textures);
    for (int i = 0; i < 2; ++i) {
        const int edge = i ? 96 : 128;
        glBindTexture(GL_TEXTURE_2D, textures[i]);
        glTexStorage2D(GL_TEXTURE_2D, 1, i ? GL_RGBA8 : GL_SRGB8_ALPHA8, edge, edge);
        glBindTexture(GL_TEXTURE_2D, 0);
        graphics.bind(textures[i], edge, edge);
        GLint viewport[4]{};
        glGetIntegerv(GL_VIEWPORT, viewport);
        assert(viewport[2] == edge && viewport[3] == edge);
        const int center = edge / 2;
        renderer.draw(cube, view, false);
        assert((pixel(0, 0) == Pixel{0, 0, 255, 255}));
        auto red = pixel(center, center);
        assert(red[0] > 180 && !red[1] && !red[2] && red[3] == 255);
        renderer.aim({{0, 0, 0, 1}, {0, 0, -0.06f}});
        renderer.draw(cube, view, false);
        assert(pixel(center, center)[2] > 100);
        renderer.clearAim();
        renderer.draw(labelled, view, false);
        assert((pixel(center, center) == Pixel{255, 255, 255, 255}));
        assert(pixel(center + 4, center) == red);
        renderer.draw(std::make_shared<Scene>(), view, true);
        assert(pixel(center, center) == Pixel{});
        // Top row red, bottom row transparent. Both the static composition
        // image and the in-eye projection use the page's top-left origin.
        Panel panel{{{0, 0, 0, 1}, {0, 0, -1}}, {1, 1}, 1, 2, {255, 0, 0, 255, 0, 255, 0, 0}};
        renderer.setPanels({panel});
        renderer.panel(0);
        assert((pixel(center, edge-1) == Pixel{255, 0, 0, 255}));
        assert(pixel(center, 0) == Pixel{});
        renderer.draw(cube, view, false);
        assert((pixel(center, center + edge/5) == Pixel{255, 0, 0, 255}));
        assert((pixel(center, center - edge/5) == Pixel{0, 0, 255, 255}));
        assert((pixel(center, edge-1) == Pixel{0, 0, 255, 255}));
        panel.pose.orientation = {0, 1, 0, 0};
        renderer.setPanels({panel});
        renderer.draw(cube, view, false);
        assert((pixel(center, center + edge/5) == Pixel{0, 0, 255, 255}));
        renderer.setPanels({});
        graphics.unbind();
        assert(glGetError() == GL_NO_ERROR);
    }
    glDeleteTextures(2, textures);
}
