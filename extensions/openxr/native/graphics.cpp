#include "graphics.hpp"

#include <algorithm>
#include <stdexcept>

#if defined(XR_USE_PLATFORM_ANDROID)
#include <EGL/eglext.h>
#include <dlfcn.h>
#else
#if !defined(__x86_64__) && !defined(_M_X64)
#error "crossbind OpenXR ships a Windows x64 loader only. Select the x64 architecture for Windows."
#endif
#include <GL/wglext.h>
#include <filesystem>
#endif

namespace crossbind::xr {

static void require(bool ok, const char *operation) {
    if (!ok) throw std::runtime_error(std::string("crossbind OpenXR: ") + operation);
}

Loader::Loader(const std::string &files) {
#if defined(XR_USE_PLATFORM_ANDROID)
    (void)files;
    library = dlopen("libopenxr_loader.so", RTLD_NOW | RTLD_LOCAL);
    require(library, "the app could not load libopenxr_loader.so");
    get = reinterpret_cast<PFN_xrGetInstanceProcAddr>(dlsym(library, "xrGetInstanceProcAddr"));
    if (!get) dlclose(library);
#else
    // Only load the DLL shipped with this extension. Never search the working
    // directory or PATH for the loader or its dependencies.
    const auto root = std::filesystem::path(std::u8string(files.begin(), files.end()));
    require(root.is_absolute(), "the extension's folder is missing");
    const auto path = root / L"windows" / L"x64" / L"openxr_loader.dll";
    auto module = LoadLibraryExW(path.c_str(), nullptr, LOAD_LIBRARY_SEARCH_SYSTEM32);
    require(module, "the app could not load windows/x64/openxr_loader.dll");
    library = module;
    get = reinterpret_cast<PFN_xrGetInstanceProcAddr>(GetProcAddress(module, "xrGetInstanceProcAddr"));
    if (!get) FreeLibrary(module);
#endif
    require(get, "xrGetInstanceProcAddr is missing from the loader");
}

Loader::~Loader() {
#if defined(XR_USE_PLATFORM_ANDROID)
    dlclose(library);
#else
    FreeLibrary(static_cast<HMODULE>(library));
#endif
}

#if defined(XR_USE_PLATFORM_ANDROID)

struct Context {
    XrGraphicsBindingOpenGLESAndroidKHR binding{};
    EGLSurface surface = EGL_NO_SURFACE;

    void create(XrVersion) {
        binding.type = XR_TYPE_GRAPHICS_BINDING_OPENGL_ES_ANDROID_KHR;
        binding.display = eglGetDisplay(EGL_DEFAULT_DISPLAY);
        require(binding.display != EGL_NO_DISPLAY && eglInitialize(binding.display, nullptr, nullptr),
                "cannot initialize EGL");
        require(eglBindAPI(EGL_OPENGL_ES_API), "cannot bind OpenGL ES");
        // Rendering goes into swapchain textures. A 1x1 pbuffer keeps the
        // context current without adopting or replacing the WebView surface.
        const EGLint attributes[] = {
            EGL_SURFACE_TYPE, EGL_PBUFFER_BIT, EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT_KHR,
            EGL_RED_SIZE, 8, EGL_GREEN_SIZE, 8, EGL_BLUE_SIZE, 8, EGL_ALPHA_SIZE, 8, EGL_NONE,
        };
        EGLint count = 0;
        require(eglChooseConfig(binding.display, attributes, &binding.config, 1, &count) && count,
                "no OpenGL ES 3 EGL configuration");
        const EGLint pbuffer[] = {EGL_WIDTH, 1, EGL_HEIGHT, 1, EGL_NONE};
        surface = eglCreatePbufferSurface(binding.display, binding.config, pbuffer);
        require(surface != EGL_NO_SURFACE, "cannot create the EGL pbuffer");
        const EGLint context[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE};
        binding.context = eglCreateContext(binding.display, binding.config, EGL_NO_CONTEXT, context);
        require(binding.context != EGL_NO_CONTEXT && eglMakeCurrent(binding.display, surface, surface, binding.context),
                "cannot activate an OpenGL ES 3 context");
    }

    ~Context() {
        if (binding.display == EGL_NO_DISPLAY) return;
        if (binding.context != EGL_NO_CONTEXT) {
            eglMakeCurrent(binding.display, EGL_NO_SURFACE, EGL_NO_SURFACE, EGL_NO_CONTEXT);
            eglDestroyContext(binding.display, binding.context);
        }
        if (surface != EGL_NO_SURFACE) eglDestroySurface(binding.display, surface);
        eglTerminate(binding.display);
        eglReleaseThread();
    }
};

#else

static PROC procedure(const char *name) {
    PROC proc = wglGetProcAddress(name);
    // A few Windows drivers use small integers or -1 as failure sentinels.
    const auto address = reinterpret_cast<std::uintptr_t>(proc);
    if (address <= 3 || address == UINTPTR_MAX) throw std::runtime_error(std::string("crossbind OpenXR: missing ") + name);
    return proc;
}

struct Context {
    XrGraphicsBindingOpenGLWin32KHR binding{};
    HINSTANCE app = GetModuleHandleW(nullptr);
    ATOM atom = 0;
    HWND window = nullptr;

    void create(XrVersion minimum) {
        binding.type = XR_TYPE_GRAPHICS_BINDING_OPENGL_WIN32_KHR;
        WNDCLASSW cls{};
        cls.style = CS_OWNDC;
        cls.lpfnWndProc = DefWindowProcW;
        cls.hInstance = app;
        cls.lpszClassName = L"CrossbindOpenXR";
        atom = RegisterClassW(&cls);
        require(atom, "cannot register the OpenGL window");
        window = CreateWindowExW(0, cls.lpszClassName, L"", WS_POPUP, 0, 0, 1, 1, nullptr, nullptr, app, nullptr);
        require(window, "cannot create the OpenGL window");
        binding.hDC = GetDC(window);
        require(binding.hDC, "cannot get the window's device context");
        PIXELFORMATDESCRIPTOR pixel{};
        pixel.nSize = sizeof(pixel);
        pixel.nVersion = 1;
        pixel.dwFlags = PFD_DRAW_TO_WINDOW | PFD_SUPPORT_OPENGL | PFD_DOUBLEBUFFER;
        pixel.iPixelType = PFD_TYPE_RGBA;
        pixel.cColorBits = 32;
        pixel.cAlphaBits = 8;
        const int format = ChoosePixelFormat(binding.hDC, &pixel);
        require(format && SetPixelFormat(binding.hDC, format, &pixel), "no suitable OpenGL pixel format");

        // WGL can only resolve the core-context constructor with a current
        // legacy context. Replace it before creating the OpenXR session.
        binding.hGLRC = wglCreateContext(binding.hDC);
        require(binding.hGLRC && wglMakeCurrent(binding.hDC, binding.hGLRC), "cannot initialize WGL");
        const auto createContext = reinterpret_cast<PFNWGLCREATECONTEXTATTRIBSARBPROC>(procedure("wglCreateContextAttribsARB"));
        const XrVersion version = std::max<XrVersion>(XR_MAKE_VERSION(3, 3, 0), minimum);
        const int attributes[] = {
            WGL_CONTEXT_MAJOR_VERSION_ARB, int(XR_VERSION_MAJOR(version)),
            WGL_CONTEXT_MINOR_VERSION_ARB, int(XR_VERSION_MINOR(version)),
            WGL_CONTEXT_PROFILE_MASK_ARB, WGL_CONTEXT_CORE_PROFILE_BIT_ARB, 0,
        };
        const auto core = createContext(binding.hDC, nullptr, attributes);
        require(core, "cannot create the OpenGL core profile requested by OpenXR");
        wglMakeCurrent(nullptr, nullptr);
        wglDeleteContext(binding.hGLRC);
        binding.hGLRC = core;
        require(wglMakeCurrent(binding.hDC, core), "cannot activate the OpenGL core context");
#define CROSSBIND_XR_LOAD_GL(name, upper) name = reinterpret_cast<PFNGL##upper##PROC>(procedure(#name));
        CROSSBIND_XR_GL_FUNCTIONS(CROSSBIND_XR_LOAD_GL)
#undef CROSSBIND_XR_LOAD_GL
        glEnable(GL_FRAMEBUFFER_SRGB);
    }

    ~Context() {
        if (binding.hGLRC) {
            wglMakeCurrent(nullptr, nullptr);
            wglDeleteContext(binding.hGLRC);
        }
        if (binding.hDC) ReleaseDC(window, binding.hDC);
        if (window) DestroyWindow(window);
        if (atom) UnregisterClassW(MAKEINTRESOURCEW(atom), app);
    }
};

#endif

// Partially initialized contexts and buffers are also released when setup throws.
struct Graphics::State {
    Context context;
    GLuint framebuffer = 0;
    GLuint depth = 0;
    uint32_t width = 0;
    uint32_t height = 0;

    ~State() {
        if (framebuffer) glDeleteFramebuffers(1, &framebuffer);
        if (depth) glDeleteRenderbuffers(1, &depth);
    }
};

Graphics::Graphics(XrInstance instance, XrSystemId system, PFN_xrGetInstanceProcAddr get)
    : state(std::make_unique<State>()) {
#if defined(XR_USE_PLATFORM_ANDROID)
    constexpr auto name = "xrGetOpenGLESGraphicsRequirementsKHR";
    PFN_xrGetOpenGLESGraphicsRequirementsKHR query = nullptr;
    XrGraphicsRequirementsOpenGLESKHR requirements{};
    requirements.type = XR_TYPE_GRAPHICS_REQUIREMENTS_OPENGL_ES_KHR;
#else
    constexpr auto name = "xrGetOpenGLGraphicsRequirementsKHR";
    PFN_xrGetOpenGLGraphicsRequirementsKHR query = nullptr;
    XrGraphicsRequirementsOpenGLKHR requirements{};
    requirements.type = XR_TYPE_GRAPHICS_REQUIREMENTS_OPENGL_KHR;
#endif
    require(XR_SUCCEEDED(get(instance, name, reinterpret_cast<PFN_xrVoidFunction *>(&query))) && query, name);
    require(XR_SUCCEEDED(query(instance, system, &requirements)), "cannot query the graphics requirements");
    state->context.create(requirements.minApiVersionSupported);
    GLint major = 0, minor = 0;
    glGetIntegerv(GL_MAJOR_VERSION, &major);
    glGetIntegerv(GL_MINOR_VERSION, &minor);
    require(XR_MAKE_VERSION(major, minor, 0) >= requirements.minApiVersionSupported,
            "the GL driver does not meet the runtime's minimum version");
    glGenFramebuffers(1, &state->framebuffer);
    glGenRenderbuffers(1, &state->depth);
    require(state->framebuffer && state->depth, "cannot allocate the framebuffer");
}

Graphics::~Graphics() = default;

const void *Graphics::binding() const { return &state->context.binding; }

int64_t Graphics::format(const std::vector<int64_t> &supported) const {
    for (int64_t candidate : {GL_SRGB8_ALPHA8, GL_RGBA8}) {
        if (std::find(supported.begin(), supported.end(), candidate) != supported.end()) return candidate;
    }
    throw std::runtime_error("crossbind OpenXR: runtime supplies no RGBA8 or sRGB8 alpha swapchain");
}

void Graphics::bind(uint32_t image, uint32_t width, uint32_t height) {
    require(image && width && height && width <= INT32_MAX && height <= INT32_MAX, "invalid swapchain image");
    glBindFramebuffer(GL_FRAMEBUFFER, state->framebuffer);
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, image, 0);
    if (width != state->width || height != state->height) {
        glBindRenderbuffer(GL_RENDERBUFFER, state->depth);
        glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, GLsizei(width), GLsizei(height));
        glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, state->depth);
        glBindRenderbuffer(GL_RENDERBUFFER, 0);
        state->width = width;
        state->height = height;
    }
    require(glCheckFramebufferStatus(GL_FRAMEBUFFER) == GL_FRAMEBUFFER_COMPLETE, "incomplete swapchain framebuffer");
    glViewport(0, 0, GLsizei(width), GLsizei(height));
}

void Graphics::unbind() {
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, 0, 0);
    glBindFramebuffer(GL_FRAMEBUFFER, 0);
    glFlush();
}

}  // namespace crossbind::xr
