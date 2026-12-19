// Run the macOS app's actual bridge and host bytecode without a WebView.
// A fresh process owns the runtime and all module registrations.
#include <hermes/hermes.h>
#include <jsi/jsi.h>
#include <jsi/instrumentation.h>
#include <emscripten/bind.h>
#include "src/native/bench.h"
#include <chrono>
#include <fstream>
#include <iostream>
#include <stdexcept>

namespace jsi = facebook::jsi;
using Clock = std::chrono::steady_clock;

std::shared_ptr<jsi::StringBuffer> readBundle(const char *path) {
    std::ifstream input(path, std::ios::binary);
    if (!input) throw std::runtime_error(path);
    return std::make_shared<jsi::StringBuffer>(std::string(std::istreambuf_iterator<char>(input), {}));
}

int main(int argc, char **argv) {
    const bool layers = argc == 5 && std::string(argv[4]) == "--layers";
    const bool pressure = argc == 5 && std::string(argv[4]) == "--pressure";
    const bool gc = argc == 5 && std::string(argv[4]) == "--gc";
    if (!layers && !pressure && !gc && argc != 4) return 2;
    auto bundle = readBundle(argv[1]);
    auto bench = readBundle(argv[2]);
    auto ms = [](auto a, auto b) { return std::chrono::duration<double, std::milli>(b - a).count(); };
    const auto start = Clock::now();
    auto builder = ::hermes::vm::RuntimeConfig::Builder();
    if (gc) builder.withGCConfig(::hermes::vm::GCConfig::Builder().withShouldRecordStats(true).build());
    auto config = builder.withMicrotaskQueue(true).withES6BlockScoping(true).build();
    auto runtime = facebook::hermes::makeHermesRuntime(config);
    auto &rt = *runtime;
    const auto created = Clock::now();
    try {
        rt.global().setProperty(rt, "__benchClock", jsi::Function::createFromHostFunction(rt,
            jsi::PropNameID::forAscii(rt, "__benchClock"), 0,
            [&](jsi::Runtime &, const jsi::Value &, const jsi::Value *, size_t) {
                return jsi::Value(ms(start, Clock::now()));
            }));
        rt.evaluateJavaScript(bundle, argv[1]);
        if (gc) {
            rt.global().setProperty(rt, "__benchGC", jsi::Function::createFromHostFunction(rt,
                jsi::PropNameID::forAscii(rt, "__benchGC"), 1,
                [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t count) {
                    auto &stats = rt.instrumentation();
                    if (count && args[0].isBool() && args[0].getBool()) stats.collectGarbage("fixture checkpoint");
                    auto info = stats.getHeapInfo(false);
                    auto record = stats.getRecordedGCStats();
                    jsi::Object sample(rt);
                    for (const auto &[key, value] : info)
                        sample.setProperty(rt, key.c_str(), static_cast<double>(value));
                    sample.setProperty(rt, "stats", jsi::String::createFromUtf8(rt, record));
                    return jsi::Value(rt, sample);
                }));
        }
        if (pressure) {
            rt.global().setProperty(rt, "__benchHeap", jsi::Function::createFromHostFunction(rt,
                jsi::PropNameID::forAscii(rt, "__benchHeap"), 0,
                [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *, size_t) {
                    auto &stats = rt.instrumentation();
                    stats.collectGarbage("binding-bench pressure sample");
                    auto info = stats.getHeapInfo(false);
                    jsi::Object sample(rt);
                    for (const auto &[key, value] : info)
                        sample.setProperty(rt, key.c_str(), static_cast<double>(value));
                    return jsi::Value(rt, sample);
                }));
        }
        if (layers) {
            rt.global().setProperty(rt, "__benchAdd", jsi::Function::createFromHostFunction(rt,
                jsi::PropNameID::forAscii(rt, "__benchAdd"), 2,
                [](jsi::Runtime &rt, const jsi::Value &, const jsi::Value *args, size_t count) {
                    if (count != 2 || !args[0].isNumber() || !args[1].isNumber())
                        throw jsi::JSError(rt, "expected two integers");
                    double a = args[0].getNumber(), b = args[1].getNumber();
                    if (!(a >= -1000000 && a <= 1000000 && b >= -1000000 && b <= 1000000) ||
                        a != int(a) || b != int(b)) throw jsi::JSError(rt, "invalid bench input");
                    return jsi::Value(benchAdd(int(a), int(b)));
                }));
            rt.evaluateJavaScript(bench, argv[2]);
        }
        const auto loaded = Clock::now();
        emscripten::internal::_embind_initialize_bindings(rt, argv[3]);
        const auto registered = Clock::now();
        rt.global().getPropertyAsFunction(rt, "__crossbind_start").call(rt);
        const auto ready = Clock::now();
        rt.evaluateJavaScript(bench, argv[2]);
        auto data = rt.global().getProperty(rt, "__benchReport").asString(rt).utf8(rt);
        std::cout << "{\"target\":\"" << (layers ? "hermes-layers" : gc ? "hermes-gc" : "hermes-direct") << "\",\"createMs\":" << ms(start, created)
                  << ",\"loadMs\":" << ms(created, loaded) << ",\"registerMs\":" << ms(loaded, registered)
                  << ",\"startMs\":" << ms(registered, ready) << ",\"report\":" << data << "}\n";
    } catch (const jsi::JSError &error) {
        std::cerr << error.getMessage() << '\n' << error.getStack() << '\n';
        return 1;
    } catch (const std::exception &error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
