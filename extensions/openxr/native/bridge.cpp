#include "scene.hpp"
#include "session.hpp"
#include <crossbind/extension.h>

#include <algorithm>
#include <atomic>
#include <cmath>
#include <mutex>
#include <stdexcept>
#include <thread>
#include <unordered_set>

#ifdef __ANDROID__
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
    bool handTracking, passthrough;
    std::atomic<bool> started{false}, stop{false}, finished{false};
    std::mutex mutex;
    std::shared_ptr<const Scene> scene = std::make_shared<Scene>();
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
// JNI references from the UI thread cannot be used after onPause. Make
// another global reference for this thread, independent of the next resume.
struct Attached {
    JavaVM* vm;
    JNIEnv* env = nullptr;
    jobject activity = nullptr;

    explicit Attached(JavaVM* vm) : vm(vm) {
        if (vm->AttachCurrentThread(&env, nullptr) != JNI_OK) invalid("could not attach the render thread to Android");
    }
    ~Attached() {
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
        {
            std::lock_guard lock(host.mutex);
            if (host.resumed && !state->stop) attached.activity = attached.env->NewGlobalRef(host.resumed);
        }
        if (!attached.activity) {
            if (attached.env->ExceptionCheck()) attached.env->ExceptionClear();
            invalid("needs a resumed activity");
        }
        options.activity = attached.activity;
#endif
        if (probe) {
            if (!state->stop) supported = hasHeadset(options);
        } else if (!state->stop) {
            runSession(options, {
                [&] { return state->stop.load(); },
                [&] {
                    std::lock_guard lock(state->mutex);
                    return state->scene;
                },
                [&] {
                    state->started = true;
                    call.send(Value::Object{{"session", state->id}});
                },
                [&](std::string id) { call.send(Value::Object{{"select", std::move(id)}}); },
            });
        }
    } catch (const std::exception& e) {
        failure = e.what();
    } catch (...) {
        failure = "unknown render thread failure";
    }
    state->finished = true;
    if (probe) call.resolve(supported && !state->stop);
    else if (failure.empty() || state->stop) call.resolve();
    else call.reject("crossbind: openxr session failed: " + failure);
}

void start(Call call, const Value& enabled, const std::string& files, bool probe) {
    Options options;
    options.files = files;
    options.handTracking = call.options()["handTracking"].asBool(false);
    options.passthrough = call.options()["passthrough"].asBool(false);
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
    if (!host.resumed) invalid("needs a resumed activity");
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
Java_dev_crossbind_extension_openxr_OpenXR_resume(JNIEnv* env, jclass, jobject activity) {
    std::lock_guard lock(host.mutex);
    if (host.resumed && env->IsSameObject(activity, host.resumed)) return;
    if (host.resumed) {
        if (host.current) host.current->stop = true;
        env->DeleteGlobalRef(host.resumed);
    }
    host.resumed = nullptr;
    if (env->GetJavaVM(&host.vm) == JNI_OK) host.resumed = env->NewGlobalRef(activity);
}

extern "C" JNIEXPORT void JNICALL
Java_dev_crossbind_extension_openxr_OpenXR_pause(JNIEnv* env, jclass, jobject activity) {
    std::lock_guard lock(host.mutex);
    if (!host.resumed || !env->IsSameObject(activity, host.resumed)) return;
    if (host.current) host.current->stop = true;
    env->DeleteGlobalRef(host.resumed);
    host.resumed = nullptr;
}
#endif
} // namespace crossbind::xr

void crossbind_extension_openxr(crossbind::Registry& registry) {
    using namespace crossbind::xr;
    registry.function("openxr.supported", [enabled = registry.options(), files = registry.files()](crossbind::Call call) {
        start(std::move(call), enabled, files, true);
    });
    registry.function("openxr.start", [enabled = registry.options(), files = registry.files()](crossbind::Call call) {
        start(std::move(call), enabled, files, false);
    });
    registry.function("openxr.render", [](crossbind::Call call) {
        auto state = sessionOf(call);
        if (state->stop || state->finished) invalid("session has ended");
        auto next = readScene(call.options()["scene"]);
        {
            std::lock_guard lock(state->mutex);
            state->scene.swap(next);
        }
        call.resolve();
    });
    registry.function("openxr.end", [](crossbind::Call call) {
        sessionOf(call)->stop = true;
        call.resolve();
    });
    registry.onQuit([] { host.shutdown(); });
}
