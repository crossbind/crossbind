#ifdef CROSSBIND_HARMONY_NODE
#include <node_api.h>
#else
#include <napi/native_api.h>
#endif
#include "platform-abi/host/probe.h"
#include <cmath>
#include <cstring>

static napi_value TypeError(napi_env env, const char* text) {
    napi_throw_type_error(env, nullptr, text);
    return nullptr;
}

static napi_value Failure(napi_env env, const char* text) {
    napi_throw_error(env, nullptr, text);
    return nullptr;
}

static napi_value Add(napi_env env, napi_callback_info info) {
    napi_value args[3], result;
    size_t count = 3;
    if (napi_get_cb_info(env, info, &count, args, nullptr, nullptr) != napi_ok || count != 2)
        return TypeError(env, "add expects two integers");
    int32_t values[2];
    for (size_t i = 0; i < count; ++i) {
        double value;
        if (napi_get_value_double(env, args[i], &value) != napi_ok) return TypeError(env, "Expected a number");
        if (!std::isfinite(value) || value < INT32_MIN || value > INT32_MAX || value != std::trunc(value)) {
            napi_throw_range_error(env, nullptr, "Expected a signed 32-bit integer");
            return nullptr;
        }
        values[i] = static_cast<int32_t>(value);
    }
    const auto sum = probe_add(values[0], values[1]);
    if (napi_create_double(env, static_cast<double>(sum), &result) != napi_ok) return Failure(env, "Cannot return sum");
    return result;
}

static napi_value Copy(napi_env env, napi_callback_info info) {
    napi_value args[2], result;
    size_t count = 2, length = 0;
    bool buffer = false, detached = false;
    void *input = nullptr, *output = nullptr;
    if (napi_get_cb_info(env, info, &count, args, nullptr, nullptr) != napi_ok || count != 1 ||
        napi_is_arraybuffer(env, args[0], &buffer) != napi_ok || !buffer ||
        napi_is_detached_arraybuffer(env, args[0], &detached) != napi_ok || detached ||
        napi_get_arraybuffer_info(env, args[0], &input, &length) != napi_ok)
        return TypeError(env, "copy expects one attached ArrayBuffer");

    // The producer owns its allocation. ArkTS gets a separate allocation, including on a zero-length copy.
    Buffer bytes{};
    if (probe_copy(static_cast<const uint8_t*>(input), length, &bytes) != OK) return Failure(env, "Cannot copy bytes");
    const auto status = napi_create_arraybuffer(env, bytes.len, &output, &result);
    if (status == napi_ok && bytes.len) std::memcpy(output, bytes.data, bytes.len);
    probe_free(&bytes);
    if (status != napi_ok) return Failure(env, "Cannot return bytes");
    return result;
}

static napi_value Init(napi_env env, napi_value exports) {
    const napi_property_descriptor functions[] = {
        {"add", nullptr, Add, nullptr, nullptr, nullptr, napi_default, nullptr},
        {"copy", nullptr, Copy, nullptr, nullptr, nullptr, napi_default, nullptr},
    };
    if (napi_define_properties(env, exports, 2, functions) != napi_ok) return Failure(env, "Cannot register probe");
    return exports;
}

#ifdef CROSSBIND_HARMONY_NODE
NAPI_MODULE(probe, Init)
#else
__attribute__((constructor)) static void RegisterProbe() {
    static napi_module module = {1, 0, nullptr, Init, CROSSBIND_HARMONY_NAME, nullptr, {0}};
    napi_module_register(&module);
}
#endif
