#include "scene.hpp"
#include "session.hpp"
#include <crossbind/extension.h>

#include <algorithm>
#include <atomic>
#include <cmath>
#include <mutex>
#include <optional>
#include <stdexcept>
#include <thread>
#include <unordered_set>

#ifdef __ANDROID__
#include <chrono>
#include <jni.h>
#endif

namespace crossbind::xr {
namespace {

[[noreturn]] void invalid(const char* message) {
    throw std::invalid_argument(std::string("crossbind: openxr ") + message);
}

float measure(const Value& value, bool positive = false) {
    double n = value.asNumber();
    if (!std::isfinite(n) || std::abs(n) > 1e6 || (positive && static_cast<float>(n) <= 0))
        invalid("expected a finite coordinate or positive dimension within ±1,000,000");
    return static_cast<float>(n);
}

Vec3 triple(const Value& value, bool positive = false) {
    const auto& values = value.asArray();
    if (values.size() != 3) invalid("expected a vector with three elements");
    return {measure(values[0], positive), measure(values[1], positive), measure(values[2], positive)};
}

std::string color(const Value& value) {
    const auto& text = value.asString();
    if (text.size() != 7 || text[0] != '#' || text.find_first_not_of("0123456789abcdefABCDEF", 1) != std::string::npos)
        invalid("expected a #rrggbb color");
    return text;
}

// Treat the page's messages as untrusted even when the JS scene builder also
// checks them. A refused snapshot leaves the previous frame's scene intact.
std::shared_ptr<const Scene> readScene(const Value& snapshot) {
    const auto& objects = snapshot["objects"].asArray();
    if (objects.size() > 1024) invalid("accepts up to 1024 scene objects");
    auto scene = std::make_shared<Scene>();
    scene->background = color(snapshot["background"]);
    std::unordered_set<std::string> ids;
    size_t characters = 0;
    scene->objects.reserve(objects.size());
    for (const auto& item : objects) {
        const auto& id = item["id"].asString();
        if (id.empty() || id.size() > 128 || id.find('\0') != std::string::npos || !ids.insert(id).second)
            invalid("expected a unique id of 1 to 128 bytes");
        auto& object = scene->objects.emplace_back();
        object.id = id;
        object.color = color(item["color"]);
        object.position = triple(item["position"]);
        object.rotation = triple(item["rotation"]);
        const auto& type = item["type"].asString();
        if (type == "box") {
            object.size = triple(item["size"], true);
        } else if (type == "text") {
            const auto& text = item["text"].asString();
            if (text.size() > 256 || (characters += text.size()) > 4096 ||
                !std::all_of(text.begin(), text.end(), [](unsigned char c) { return c >= 32 && c <= 126; }))
                invalid("expected printable ASCII text up to 256 characters per label and 4096 per scene");
            object.text = text;
            object.size[0] = measure(item["size"], true);
        } else {
            invalid("expected box or text");
        }
        object.type = type;
    }
    return scene;
}

struct Session {
    uint64_t page;
    std::string id;
#ifdef __ANDROID__
    bool hybrid = false, project = false;
    jlong ticket = 0;
#endif
    bool handTracking, passthrough;
    std::atomic<bool> started{false}, stop{false}, finished{false};
    std::mutex mutex;
    std::shared_ptr<const Scene> scene = std::make_shared<Scene>();
    std::optional<Call> frame; // the page waiting for the next one
};

// A single headset serves a single page. A new session from the same page must
// also have its own id so an old edit or delayed stop cannot affect it.
struct Host {
    std::mutex mutex;
    std::shared_ptr<Session> current;
    uint64_t sequence = 0;
    std::thread worker;
    bool quitting = false;
#ifdef __ANDROID__
    JavaVM* vm = nullptr;
    jobject resumed = nullptr;
    jclass launcher = nullptr;
    bool headset = false, hands = false, passthrough = false;
    bool projectDeclined = false;
#endif

    void shutdown() {
        std::thread joining;
        {
            std::lock_guard lock(mutex);
            quitting = true;
            if (current) current->stop = true;
            joining = std::move(worker);
        }
        if (joining.joinable()) joining.join();
    }
    ~Host() { shutdown(); }
};

Host host;

#ifdef __ANDROID__
// Worker-local refs live until DetachCurrentThread, even after the panel
// pauses and gives up its global refs. Never wait on Java under host.mutex.
struct Attached {
    JavaVM* vm;
    JNIEnv* env = nullptr;
    jobject panel = nullptr;
    jobject activity = nullptr;
    jclass launcher = nullptr;
    jmethodID release = nullptr;
    jlong ticket = 0;

    explicit Attached(JavaVM* vm) : vm(vm) {
        if (vm->AttachCurrentThread(&env, nullptr) != JNI_OK) invalid("could not attach the render thread to Android");
    }

    jobject target(const Session& state) {
        {
            std::lock_guard lock(host.mutex);
            if (host.resumed && !state.stop) {
                panel = env->NewLocalRef(host.resumed);
                if (panel && state.hybrid) launcher = static_cast<jclass>(env->NewLocalRef(host.launcher));
            }
        }
        if (!panel || (state.hybrid && !launcher)) invalid("needs a resumed activity");
        if (!launcher) return panel;
        release = env->GetStaticMethodID(launcher, "release", "(Landroid/app/Activity;J)V");
        if (!release) invalid("could not find immersive release");
        auto open = env->GetStaticMethodID(launcher, "acquire", "(Landroid/app/Activity;J)Landroid/app/Activity;");
        if (!open) invalid("could not find immersive launch");
        ticket = state.ticket;
        auto result = env->CallStaticObjectMethod(launcher, open, panel, ticket);
        if (env->ExceptionCheck() || !result) invalid("could not resume the immersive activity");
        return result;
    }

    jobject acquire(const Session& state) {
        // The OpenXR runtime may use its activity from a different thread.
        activity = env->NewGlobalRef(target(state));
        if (!activity) invalid("could not hold the Android activity");
        return activity;
    }

    ~Attached() {
        if (env->ExceptionCheck()) env->ExceptionClear();
        if (ticket) {
            env->CallStaticVoidMethod(launcher, release, panel, ticket);
            if (env->ExceptionCheck()) env->ExceptionClear();
        }
        if (activity) env->DeleteGlobalRef(activity);
        vm->DetachCurrentThread();
    }
};
#endif

void run(const std::shared_ptr<Session>& state, Call call, Options options, bool probe) {
    std::string failure;
    bool supported = false;
    try {
#ifdef __ANDROID__
        Attached attached(static_cast<JavaVM*>(options.vm));
        options.activity = attached.acquire(*state);
        const auto deadline = std::chrono::steady_clock::now() + std::chrono::seconds(10);
#endif
        if (probe) {
            if (!state->stop) supported = hasHeadset(options);
        } else if (!state->stop) {
            runSession(options, {
                [&] {
#ifdef __ANDROID__
                    if (state->hybrid && !state->started && std::chrono::steady_clock::now() >= deadline)
                        invalid("timed out waiting for the immersive session to become ready");
#endif
                    return state->stop.load();
                },
                [&] {
                    std::lock_guard lock(state->mutex);
                    return state->scene;
                },
                [&](bool compositionLayers) {
                    state->started = true;
                    call.send(Value::Object{{"session", state->id}, {"compositionLayers", compositionLayers}});
                },
                [&](std::string id) { call.send(Value::Object{{"select", std::move(id)}}); },
                [&](double time) {
                    std::optional<Call> waiting;
                    {
                        std::lock_guard lock(state->mutex);
                        waiting.swap(state->frame);
                    }
                    if (waiting) waiting->resolve(time);
                },
            });
        }
    } catch (const std::exception& e) {
        failure = e.what();
    } catch (...) {
        failure = "unknown render thread failure";
    }
#ifdef __ANDROID__
    // Runtime EXITING or loss also hands control back to the user.
    if (state->project && state->started && !state->stop) {
        std::lock_guard lock(host.mutex);
        if (!state->stop) host.projectDeclined = true;
    }
#endif
    std::optional<Call> waiting;
    {
        std::lock_guard lock(state->mutex);
        state->finished = true;
        waiting.swap(state->frame);
    }
    if (waiting) waiting->resolve();
    if (probe) call.resolve(supported && !state->stop);
    else if (failure.empty() || state->stop) call.resolve();
    else call.reject("crossbind: openxr session failed: " + failure);
}

std::vector<Panel> readPanels(const Value& input) {
    if (input.isNull()) return {};
    const auto& list = input.asArray();
    if (list.size() > maxPanels) invalid("accepts at most four panels");
    std::unordered_set<std::string> ids;
    std::vector<Panel> panels;
    size_t pixels = 0;
    for (const auto& item : list) {
        const auto& id = item["id"].asString();
        if (id.empty() || id.size() > 128 || id.find('\0') != std::string::npos || !ids.insert(id).second)
            invalid("expected a unique panel id of 1 to 128 bytes");
        auto dimension = [](const Value& value) {
            double n = value.asNumber();
            if (!(n >= 1 && n <= 2048 && std::floor(n) == n)) invalid("expected panel dimensions from 1 to 2048 pixels");
            return static_cast<uint32_t>(n);
        };
        auto& panel = panels.emplace_back();
        panel.width = dimension(item["width"]);
        panel.height = dimension(item["height"]);
        const auto& bytes = item["pixels"].asBytes();
        const auto area = size_t{panel.width} * panel.height;
        if ((pixels += area) > 4194304 || bytes.size() != area * 4)
            invalid("expected RGBA panels with up to 4194304 pixels in total");
        const auto& size = item["size"].asArray();
        if (size.size() != 2) invalid("expected width and height in metres for a panel");
        panel.size = {measure(size[0], true), measure(size[1], true)};
        const auto [x, y, z] = triple(item["position"]);
        panel.pose.position = {x, y, z};
        // Three.js XYZ Euler angles to the OpenXR quaternion, local +Z facing the viewer.
        const auto [a, b, c] = triple(item["rotation"]);
        const auto ca = std::cos(a/2), cb = std::cos(b/2), cc = std::cos(c/2);
        const auto sa = std::sin(a/2), sb = std::sin(b/2), sc = std::sin(c/2);
        panel.pose.orientation = {sa*cb*cc + ca*sb*sc, ca*sb*cc - sa*cb*sc, ca*cb*sc + sa*sb*cc, ca*cb*cc - sa*sb*sc};
        panel.pixels = bytes;
    }
    return panels;
}

void start(Call call, const Value& enabled, const std::string& files, bool probe) {
    Options options;
    options.files = files;
    options.handTracking = call.options()["handTracking"].asBool(false);
    options.passthrough = call.options()["passthrough"].asBool(false);
    if (!probe) options.panels = readPanels(call.options()["panels"]);
    if (options.handTracking && !enabled["handTracking"].asBool(false)) invalid("needs handTracking enabled in crossbind.config.js");
    if (options.passthrough && !enabled["passthrough"].asBool(false)) invalid("needs passthrough enabled in crossbind.config.js");
    auto state = std::make_shared<Session>();
    state->page = call.page().id();
    state->handTracking = options.handTracking;
    state->passthrough = options.passthrough;
    call.onCancel([state] { state->stop = true; });
    std::unique_lock lock(host.mutex);
    if (host.quitting) invalid("cannot start while the app is quitting");
    // Some runtimes only accept one instance. Never open a second one to
    // probe a headset that already belongs to a running session.
    if (auto active = host.current; active && !active->finished) {
        if (!probe) invalid("already has a session");
        lock.unlock();
        call.resolve(active->started && !active->stop && (!options.handTracking || active->handTracking)
            && (!options.passthrough || active->passthrough));
        return;
    }
#ifdef __ANDROID__
    state->project = call.page().role() == "project-xr";
    if (!probe && state->project && host.projectDeclined)
        invalid("reopen this preview from Lab to enter XR again");
    if (!host.resumed) invalid("needs a resumed activity");
    state->hybrid = host.launcher != nullptr;
    if (state->hybrid) {
        if (probe) {
            // No loader or activity switch during discovery. These advertised
            // Android capabilities are conservative hints until xrGetSystem.
            const bool supported = host.headset && (!options.handTracking || host.hands)
                && (!options.passthrough || host.passthrough);
            lock.unlock();
            call.resolve(supported);
            return;
        }
        if (!host.headset) invalid("needs an XR headset with head tracking");
    }
    state->ticket = static_cast<jlong>(host.sequence + 1);
    options.vm = host.vm;
#endif
    state->id = std::to_string(++host.sequence);
    // Only a thread which has released its XR resources and all host locks
    // reaches finished. The active render loop never blocks the page thread.
    if (host.worker.joinable()) host.worker.join();
    host.worker = std::thread(run, state, std::move(call), std::move(options), probe);
    host.current = state;
}

std::shared_ptr<Session> sessionOf(const Call& call) {
    std::lock_guard lock(host.mutex);
    auto state = host.current;
    if (!state || !state->started || state->page != call.page().id() || state->id != call.options()["session"].asString())
        invalid("session does not belong to this page");
    return state;
}

} // namespace

#ifdef __ANDROID__
extern "C" JNIEXPORT void JNICALL
Java_dev_crossbind_extension_openxr_OpenXR_resume(JNIEnv* env, jclass, jobject activity, jclass launcher,
                                                 jboolean headset, jboolean hands, jboolean passthrough) {
    std::lock_guard lock(host.mutex);
    if (host.resumed && env->IsSameObject(activity, host.resumed)) return;
    if (host.resumed) {
        if (host.current) host.current->stop = true;
        env->DeleteGlobalRef(host.resumed);
    }
    if (host.launcher) env->DeleteGlobalRef(host.launcher);
    host.resumed = nullptr;
    host.launcher = nullptr;
    host.headset = headset;
    host.hands = hands;
    host.passthrough = passthrough;
    if (env->GetJavaVM(&host.vm) != JNI_OK) return;
    if (launcher) {
        host.launcher = static_cast<jclass>(env->NewGlobalRef(launcher));
        if (!host.launcher) return;
    }
    host.resumed = env->NewGlobalRef(activity);
}

extern "C" JNIEXPORT void JNICALL
Java_dev_crossbind_extension_openxr_OpenXR_pause(JNIEnv* env, jclass, jobject activity) {
    std::lock_guard lock(host.mutex);
    if (!host.resumed || !env->IsSameObject(activity, host.resumed)) return;
    if (host.current && !host.current->hybrid) host.current->stop = true;
    env->DeleteGlobalRef(host.resumed);
    if (host.launcher) env->DeleteGlobalRef(host.launcher);
    host.resumed = nullptr;
    host.launcher = nullptr;
}

extern "C" JNIEXPORT jboolean JNICALL
Java_dev_crossbind_extension_openxr_OpenXR_alive(JNIEnv*, jclass, jlong ticket) {
    std::lock_guard lock(host.mutex);
    const auto& state = host.current;
    return state && state->hybrid && state->ticket == ticket && !state->stop && !state->finished && !host.quitting;
}

extern "C" JNIEXPORT void JNICALL
Java_dev_crossbind_extension_openxr_OpenXR_interrupt(JNIEnv*, jclass, jlong ticket) {
    std::lock_guard lock(host.mutex);
    const auto& state = host.current;
    if (!state || !state->hybrid || state->ticket != ticket || state->finished) return;
    if (state->project && !state->stop) host.projectDeclined = true;
    state->stop = true;
}
#endif
} // namespace crossbind::xr

void crossbind_extension_openxr(crossbind::Registry& registry) {
    using namespace crossbind::xr;
    std::vector<std::string> roles{"app"};
#ifdef __ANDROID__
    if (registry.options()["preview"].asBool(false)) {
        roles.emplace_back("project-xr");
        // A dismissed project cannot re-enter by reloading its WebView.
        // Require a return to the trusted Lab page before any fresh launch.
        registry.onPage([](const crossbind::Page& page) {
            if (page.role() != "app") return;
            std::lock_guard lock(host.mutex);
            host.projectDeclined = false;
        });
    }
#endif
    registry.function("openxr.supported", roles, [enabled = registry.options(), files = registry.files()](crossbind::Call call) {
        start(std::move(call), enabled, files, true);
    });
    registry.function("openxr.start", roles, [enabled = registry.options(), files = registry.files()](crossbind::Call call) {
        start(std::move(call), enabled, files, false);
    });
    registry.function("openxr.render", roles, [](crossbind::Call call) {
        auto state = sessionOf(call);
        if (state->stop || state->finished) invalid("session has ended");
        auto next = readScene(call.options()["scene"]);
        {
            std::lock_guard lock(state->mutex);
            state->scene.swap(next);
        }
        call.resolve();
    });
    // The page asks for each frame, so a slow one skips some and none queue up.
    // A sleeping headset leaves it waiting. Null means the session is over.
    registry.function("openxr.frame", roles, [](crossbind::Call call) {
        auto state = sessionOf(call);
        {
            std::lock_guard lock(state->mutex);
            if (state->frame) invalid("already waits for a frame");
            if (!state->finished) {
                state->frame = std::move(call);
                return;
            }
        }
        call.resolve();
    });
    registry.function("openxr.end", roles, [](crossbind::Call call) {
        sessionOf(call)->stop = true;
        call.resolve();
    });
    registry.onQuit([] { host.shutdown(); });
}
