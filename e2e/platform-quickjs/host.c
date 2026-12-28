// Handwritten C module for the H0 producers. It exercises the host boundary separately
// from the web and JSI adapters used by generated bindings.
#include "../platform-abi/host/probe.h"
#include <quickjs.h>
#include <dlfcn.h>
#include <math.h>
#include <stdio.h>
#include <string.h>

typedef struct {
    __typeof__(&probe_add) add;
    __typeof__(&probe_copy) copy;
    __typeof__(&probe_free) release;
    int live;
} Producer;

static JSClassID buffer_id;

static JSValue add(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
    if (argc != 2 || !JS_IsNumber(argv[0]) || !JS_IsNumber(argv[1]))
        return JS_ThrowTypeError(ctx, "add expects two numbers");
    double n[2];
    for (int i = 0; i < 2; i++) {
        if (JS_ToFloat64(ctx, &n[i], argv[i]) < 0) return JS_EXCEPTION;
        if (n[i] < INT32_MIN || n[i] > INT32_MAX || trunc(n[i]) != n[i])
            return JS_ThrowRangeError(ctx, "add expects signed 32-bit integers");
    }
    Producer *producer = JS_GetRuntimeOpaque(JS_GetRuntime(ctx));
    return JS_NewInt64(ctx, producer->add((int32_t)n[0], (int32_t)n[1]));
}

static void finalize(JSRuntime *rt, JSValue value) {
    Buffer *slot = JS_GetOpaque(value, buffer_id);
    if (!slot) return;
    Producer *producer = JS_GetRuntimeOpaque(rt);
    producer->release(slot);
    producer->live--;
    js_free_rt(rt, slot);
}

static JSValue hold(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
    if (argc != 1 || !JS_IsString(argv[0])) return JS_ThrowTypeError(ctx, "hold expects a string");
    size_t len;
    const char *input = JS_ToCStringLen(ctx, &len, argv[0]);
    if (!input) return JS_EXCEPTION;
    Producer *producer = JS_GetRuntimeOpaque(JS_GetRuntime(ctx));
    Buffer *slot = js_mallocz(ctx, sizeof(*slot));
    int status = slot ? producer->copy((const uint8_t *)input, len, slot) : NO_MEMORY;
    JS_FreeCString(ctx, input);
    if (status != OK) {
        js_free(ctx, slot);
        return status == NO_MEMORY ? JS_ThrowOutOfMemory(ctx) : JS_ThrowTypeError(ctx, "invalid native buffer");
    }
    JSValue obj = JS_NewObjectProtoClass(ctx, JS_NULL, buffer_id);
    if (JS_IsException(obj)) {
        producer->release(slot);
        js_free(ctx, slot);
        return obj;
    }
    JS_SetOpaque(obj, slot);
    producer->live++;
    return obj;
}

static JSValue read_text(JSContext *ctx, JSValueConst self, int argc, JSValueConst *argv) {
    if (argc != 1) return JS_ThrowTypeError(ctx, "read expects a buffer");
    Buffer *slot = JS_GetOpaque2(ctx, argv[0], buffer_id);
    if (!slot) return JS_EXCEPTION;
    return JS_NewStringLen(ctx, slot->len ? (const char *)slot->data : "", slot->len);
}

static const JSCFunctionListEntry functions[] = {
    JS_CFUNC_DEF("add", 2, add),
    JS_CFUNC_DEF("hold", 1, hold),
    JS_CFUNC_DEF("read", 1, read_text),
};
static const int count = sizeof(functions) / sizeof(functions[0]);

static int init(JSContext *ctx, JSModuleDef *module) {
    return JS_SetModuleExportList(ctx, module, functions, count);
}

static int check(JSContext *ctx, const char *script) {
    JSModuleDef *module = JS_NewCModule(ctx, "probe", init);
    if (!module || JS_AddModuleExportList(ctx, module, functions, count) < 0) return 0;
    JSValue result = JS_Eval(ctx, script, strlen(script), "probe.mjs", JS_EVAL_TYPE_MODULE);
    int ok = !JS_IsException(result) && JS_PromiseState(ctx, result) == JS_PROMISE_FULFILLED;
    if (!ok) {
        JSValue error = JS_IsException(result) ? JS_GetException(ctx) : JS_PromiseResult(ctx, result);
        const char *message = JS_ToCString(ctx, error);
        fprintf(stderr, "probe.mjs: %s\n", message ? message : "module failed");
        JS_FreeCString(ctx, message);
        JS_FreeValue(ctx, error);
    }
    JS_FreeValue(ctx, result);
    return ok;
}

int main(int argc, char **argv) {
    if (argc != 3) return 1;
    void *library = dlopen(argv[1], RTLD_NOW | RTLD_LOCAL);
    if (!library) {
        fprintf(stderr, "%s\n", dlerror());
        return 1;
    }
    Producer producer = {
        .add = dlsym(library, "probe_add"),
        .copy = dlsym(library, "probe_copy"),
        .release = dlsym(library, "probe_free"),
    };
    if (!producer.add || !producer.copy || !producer.release) {
        fprintf(stderr, "Expected probe_add, probe_copy and probe_free in %s\n", argv[1]);
        dlclose(library);
        return 1;
    }
    JSRuntime *rt = JS_NewRuntime();
    if (!rt) {
        dlclose(library);
        return 1;
    }
    JS_SetRuntimeOpaque(rt, &producer);
    JS_NewClassID(&buffer_id);
    const JSClassDef buffer = { "ProbeBuffer", .finalizer = finalize };
    int ok = JS_NewClass(rt, buffer_id, &buffer) == 0;
    JSContext *contexts[2] = {0};
    for (int i = 0; ok && i < 2; ++i) {
        contexts[i] = JS_NewContext(rt);
        ok = contexts[i] && check(contexts[i], argv[2]);
        JS_RunGC(rt);
        ok = ok && producer.live == i + 1;
    }
    for (int i = 1; i >= 0; --i) {
        if (contexts[i]) JS_FreeContext(contexts[i]);
        JS_RunGC(rt);
        ok = ok && producer.live == i;
    }
    JS_FreeRuntime(rt);
    // The producer must remain loaded until every finalizer has run.
    if (!ok) fprintf(stderr, "QuickJS context or buffer lifetime check failed\n");
    return dlclose(library) != 0 || !ok;
}
