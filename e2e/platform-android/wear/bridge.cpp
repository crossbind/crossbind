#include <jni.h>
#include <hermes/hermes.h>
#include "../../platform-abi/host/probe.h"

#ifdef __ANDROID__
static_assert(__ANDROID_API__ == 33);
#endif

namespace jsi = facebook::jsi;

extern "C" JNIEXPORT jint JNICALL
Java_dev_crossbind_wear_Counter_step(JNIEnv *env, jclass, jint laps, jint delta) {
    try {
        if (laps < 0 || laps > 99 || delta < 0 || delta > 1) {
            env->ThrowNew(env->FindClass("java/lang/IllegalArgumentException"), "Expected 0-99 laps and a step of 0 or 1");
            return 0;
        }
        // One runtime per activity worker. The thread exits when the activity is destroyed.
        thread_local auto runtime = facebook::hermes::makeHermesRuntime();
        auto &rt = *runtime;
        thread_local auto add = jsi::Function::createFromHostFunction(rt, jsi::PropNameID::forAscii(rt, "add"), 2,
            [](jsi::Runtime &runtime, const jsi::Value &, const jsi::Value *args, size_t size) {
                if (size != 2) throw jsi::JSError(runtime, "Expected two values");
                return jsi::Value(static_cast<double>(probe_add(args[0].asNumber(), args[1].asNumber())));
            });
        thread_local auto step = rt.evaluateJavaScript(std::make_shared<jsi::StringBuffer>(
            "(function (add, laps, delta) { return add(laps, delta) % 100; })"), "counter.js").asObject(rt).asFunction(rt);
        return static_cast<jint>(step.call(rt, add, laps, delta).asNumber());
    } catch (...) {
        env->ThrowNew(env->FindClass("java/lang/IllegalStateException"), "Hermes counter failed");
        return 0;
    }
}
