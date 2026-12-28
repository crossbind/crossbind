// The test build uses Node's own API and registration. Only the SDK build produces a UXP addon.
#if defined(CROSSBIND_NODE_CHECK)
#include <node_api.h>
#include "cleanup.hpp"
using Env = napi_env;
using Value = napi_value;
using Info = napi_callback_info;
constexpr auto success = napi_ok;
#define API(name) napi_##name
#else
#include "UxpAddon.h"
#include "UxpAddonShared.h"
using Env = addon_env;
using Value = addon_value;
using Info = addon_callback_info;
constexpr auto success = addon_ok;
#define API(name) UxpAddonApis.uxp_addon_##name
#endif

#include "boundary.hpp"

static Value fail(Env env, const char *message) {
    API(throw_error)(env, nullptr, message);
    return nullptr;
}

// No addon values or producer allocations escape this synchronous callback.
template<const Producer &producer>
static Value invoke(Env env, Info info) {
    try {
        size_t count = 2;
        Value args[2]{};
        size_t length = 0;
        if (API(get_cb_info)(env, info, &count, args, nullptr, nullptr) != success || count != 1 ||
            API(get_value_string_utf8)(env, args[0], nullptr, 0, &length) != success)
            return fail(env, "Expected one string");
        if (length > 4096) return fail(env, "Expected at most 4096 UTF-8 bytes");
        std::string input(length + 1, '\0');
        size_t written = 0;
        if (API(get_value_string_utf8)(env, args[0], input.data(), input.size(), &written) != success || written != length)
            return fail(env, "Cannot read UTF-8 input");

        return withMessage(producer, input.data(), length, [&](const std::string &message) {
            Value result = nullptr;
            if (API(create_string_utf8)(env, message.data(), message.size(), &result) != success)
                return fail(env, "Cannot create UTF-8 result");
            return result;
        });
    } catch (const std::runtime_error &error) {
        return fail(env, error.what());
    } catch (...) {
        return fail(env, "Native conversion failed");
    }
}

static Value init(Env env, Value exports) {
#if defined(CROSSBIND_NODE_CHECK)
    try {
        if (!checkCleanup<cpp>() || !checkCleanup<rust>()) return fail(env, "Native cleanup failed");
    } catch (...) {
        return fail(env, "Unexpected cleanup exception");
    }
#endif
    auto bind = [&](const char *name, auto callback) {
        Value fn = nullptr;
        return API(create_function)(env, name, std::char_traits<char>::length(name), callback, nullptr, &fn) == success &&
               API(set_named_property)(env, exports, name, fn) == success;
    };
    if (!bind("cpp", invoke<cpp>) || !bind("rust", invoke<rust>)) return fail(env, "Cannot bind native exports");
    return exports;
}

#if defined(CROSSBIND_NODE_CHECK)
NAPI_MODULE(crossbind_probe, init)
#else
static void terminate() {}
UXP_ADDON_INIT(init);
UXP_ADDON_TERMINATE(terminate);
#endif
