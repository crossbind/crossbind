#include "probe.h"
#include <quickjs.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

struct ProbeEngine {
    JSRuntime *runtime;
    JSContext *context;
    JSValue script;
    JSValue native;
    char error[160];
};

static JSValue native_probe(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
    double value;
    if (argc != 2 || !JS_IsBool(argv[1]) || !JS_IsNumber(argv[0]) || JS_ToFloat64(ctx, &value, argv[0]) < 0 ||
        !isfinite(value) || value < INT32_MIN || value > INT32_MAX || trunc(value) != value)
        return JS_ThrowRangeError(ctx, "Expected a signed 32-bit integer.");
    if (JS_ToBool(ctx, argv[1])) return JS_NewInt32(ctx, crossbind_rust_probe((int32_t)value));
    return JS_NewInt32(ctx, crossbind_probe((int32_t)value));
}

void probe_engine_destroy(ProbeEngine *engine) {
    if (!engine) return;
    if (engine->context) {
        JS_FreeValue(engine->context, engine->script);
        JS_FreeValue(engine->context, engine->native);
        JS_FreeContext(engine->context);
    }
    if (engine->runtime) JS_FreeRuntime(engine->runtime);
    free(engine);
}

ProbeEngine *probe_engine_create(void) {
    ProbeEngine *engine = calloc(1, sizeof(*engine));
    if (!engine) return NULL;
    engine->runtime = JS_NewRuntime();
    if (!engine->runtime) goto failed;
    JS_SetMemoryLimit(engine->runtime, 2 * 1024 * 1024);
    JS_SetMaxStackSize(engine->runtime, 256 * 1024);
    engine->context = JS_NewContext(engine->runtime);
    if (!engine->context) goto failed;
    // Evaluate only the bundled function. Input is passed as a value, never as source.
    static const char source[] = "(native, value) => [native(value, false), native(value, true)]";
    engine->script = JS_Eval(engine->context, source, sizeof(source) - 1, "probe.js", JS_EVAL_TYPE_GLOBAL);
    if (JS_IsException(engine->script)) goto failed;
    engine->native = JS_NewCFunction(engine->context, native_probe, "probe", 2);
    if (JS_IsException(engine->native)) goto failed;
    return engine;
failed:
    probe_engine_destroy(engine);
    return NULL;
}

const char *probe_engine_call(ProbeEngine *engine, double value, ProbeResults *result) {
    if (!engine || !result) return "QuickJS probe is unavailable.";
    JSContext *ctx = engine->context;
    JSValue args[] = { engine->native, JS_NewFloat64(ctx, value) };
    JSValue returned = JS_Call(ctx, engine->script, JS_UNDEFINED, 2, args);
    if (JS_IsException(returned)) {
        JSValue exception = JS_GetException(ctx);
        const char *message = JS_ToCString(ctx, exception);
        snprintf(engine->error, sizeof(engine->error), "%s", message ? message : "QuickJS call failed.");
        JS_FreeCString(ctx, message);
        JS_FreeValue(ctx, exception);
        return engine->error;
    }
    JSValue cpp = JS_GetPropertyUint32(ctx, returned, 0);
    JSValue rust = JS_GetPropertyUint32(ctx, returned, 1);
    int ok = JS_IsNumber(cpp) && JS_IsNumber(rust) &&
        JS_ToInt32(ctx, &result->cpp, cpp) == 0 && JS_ToInt32(ctx, &result->rust, rust) == 0;
    JS_FreeValue(ctx, cpp);
    JS_FreeValue(ctx, rust);
    JS_FreeValue(ctx, returned);
    return ok ? NULL : "Unexpected QuickJS result.";
}

int64_t probe_engine_bytes(ProbeEngine *engine) {
    if (!engine) return 0;
    JSMemoryUsage usage;
    JS_ComputeMemoryUsage(engine->runtime, &usage);
    return usage.memory_used_size;
}
