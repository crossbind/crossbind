#include <node_api.h>

static napi_value answer(napi_env env, napi_callback_info) {
    napi_value value;
    return napi_create_int32(env, 42, &value) == napi_ok ? value : nullptr;
}

NAPI_MODULE_INIT() {
    napi_value fn;
    return napi_create_function(env, "answer", NAPI_AUTO_LENGTH, answer, nullptr, &fn) == napi_ok ? fn : nullptr;
}
