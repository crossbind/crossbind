#include <jni.h>
#include "../platform-abi/host/probe.h"

#ifdef __ANDROID__
static_assert(__ANDROID_API__ == 31);
#endif

extern "C" JNIEXPORT jlong JNICALL
Java_dev_crossbind_tv_Screenings_add(JNIEnv *, jclass, jint left, jint right) {
    return probe_add(left, right);
}
