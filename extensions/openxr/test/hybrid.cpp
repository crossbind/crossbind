// Load the Android bridge in a desktop JVM. Only the OpenXR runtime and
// Android framework are test doubles, including when the panel is paused.
#include "../../app/cpp/src/extension.cpp"
#include <jni.h>
#include <cassert>
#include <deque>

// The NDK accepts JNIEnv**, OpenJDK's equivalent method takes void**.
#define AttachCurrentThread(p, args) AttachCurrentThread(reinterpret_cast<void**>(p), args)
#define __ANDROID__ 1
#include "../native/bridge.cpp"
#undef __ANDROID__
#undef AttachCurrentThread

namespace app = crossbind::app;
using namespace crossbind::xr;
using crossbind::Value;
using State = app::StateOf<crossbind::Call>;
std::string resourceDir() { return "resources"; }
bool crossbind::app::isLabel(const std::string& value) { return value == "app" || value == "project-xr"; }

static std::atomic<bool> fail = false, runtimeExit = false;
static std::shared_ptr<State> pending;
static std::deque<std::string> answers;
static std::mutex messages;
static jclass immersive;

static void notify(std::string answer) {
    std::lock_guard lock(messages);
    answers.push_back(std::move(answer));
}

bool crossbind::xr::hasHeadset(const Options& options) {
    assert(options.activity && options.vm && !host.current->hybrid);
    return true;
}

void crossbind::xr::runSession(const Options& options, const Callbacks& callbacks) {
    JNIEnv* env = nullptr;
    auto vm = static_cast<JavaVM*>(options.vm);
    assert(vm->GetEnv(reinterpret_cast<void**>(&env), JNI_VERSION_1_6) == JNI_OK);
    assert(options.activity && env->IsInstanceOf(static_cast<jobject>(options.activity), immersive) == host.current->hybrid);
    if (fail.exchange(false)) throw std::runtime_error("runtime refused");
    callbacks.started(false);
    while (!callbacks.stopped() && !runtimeExit.exchange(false))
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
}

extern "C" JNIEXPORT void JNICALL Java_dev_crossbind_extension_openxr_Harness_install(JNIEnv* env, jclass, jclass type) {
    immersive = static_cast<jclass>(env->NewGlobalRef(type));
    for (bool preview : {false, true}) {
        auto registry = app::RegistryAccess::of("openxr",
            Value::Object{{"preview", preview}, {"handTracking", true}, {"passthrough", true}}, {}, {});
        crossbind_extension_openxr(registry);
        std::vector<std::string> allowed{"app"};
        if (preview) allowed.emplace_back("project-xr");
        for (const auto& [name, function] : crossbind::added()) assert(function.roles == allowed);
        if (!preview) {
            crossbind::added().clear();
            crossbind::hooks().quits.clear();
        }
    }
}

extern "C" JNIEXPORT jstring JNICALL Java_dev_crossbind_extension_openxr_Harness_poll(JNIEnv* env, jclass) {
    std::lock_guard lock(messages);
    if (answers.empty()) return nullptr;
    auto result = env->NewStringUTF(answers.front().c_str());
    answers.pop_front();
    return result;
}

extern "C" JNIEXPORT void JNICALL Java_dev_crossbind_extension_openxr_Harness_send(JNIEnv* env, jclass, jstring command, jint page) {
    auto chars = env->GetStringUTFChars(command, nullptr);
    std::string name(chars);
    env->ReleaseStringUTFChars(command, chars);
    if (name == "fail") { fail = true; return; }
    if (name == "exit") { runtimeExit = true; return; }
    if (name == "cancel") {
        assert(app::cancelCall(pending));
        host.worker.join(); // cancellation must complete without pumping the UI
        return;
    }
    if (name == "quit") {
        crossbind::hooks().quits.front().second();
        env->DeleteGlobalRef(immersive);
        return;
    }
    std::string role = page == 0 ? "app" : page < 0 ? "project" : "project-xr";
    if (name == "load") {
        app::pageStarted(app::make<crossbind::Page>(uint64_t(page), uint64_t{1}, role));
        return;
    }
    auto state = std::make_shared<State>();
    state->role = role;
    state->page = page;
    if (name == "handTracking" || name == "passthrough") {
        state->options = Value::Object{{name, true}};
        name = "supported";
    }
    if (name == "start") pending = state;
    if (name == "end") state->options = Value::Object{{"session", host.current->id}};
    state->name = "openxr." + name;
    state->message = [](Value value) { assert(value["session"].isString()); notify("started"); };
    state->answer = [name](auto error, Value value, auto, auto) {
        if (error) notify(*error);
        else if (name == "supported") notify(value.asBool() ? "yes" : "no");
        else if (name == "start") notify("done");
    };
    app::runCall(std::move(state));
}
