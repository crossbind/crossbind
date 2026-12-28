#include <android/log.h>
#include <android/looper.h>
#include <jni.h>
#include <string>

// Exercise the Android framework, logging and C++ runtime in both JNI libraries.
extern "C" JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM *, void *) {
    try {
        const std::string message = "Loaded JNI bridge built for Android API " + std::to_string(__ANDROID_API__);
        __android_log_print(ANDROID_LOG_DEBUG, "crossbind", "%s (looper: %s)",
                            message.c_str(), ALooper_forThread() ? "yes" : "no");
        return JNI_VERSION_1_6;
    } catch (...) {
        return JNI_ERR;
    }
}
