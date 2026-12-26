#include "language.h"

#include <algorithm>
#include <stdexcept>
#include <utility>

#if !defined(__APPLE__) && !defined(__ANDROID__)
namespace crossbind::language {

void read(Done done) { done(std::nullopt, Value::Object{}); }
void choose(std::string, Done done) { read(std::move(done)); }

}  // namespace crossbind::language
#endif

void crossbind_extension_language(crossbind::Registry &registry) {
    using crossbind::Call;
    using crossbind::Value;
    const Value languages = registry.options()["languages"];
    const auto answer = [languages](Call call) -> crossbind::language::Done {
        return [languages, call](std::optional<std::string> failure, Value setting) {
            if (failure) {
                call.reject(*failure);
                return;
            }
            Value::Object state = setting.asObject();
            state.emplace_back("languages", languages);
            call.resolve(Value(std::move(state)));
        };
    };
    registry.function("language.read", [answer](Call call) { crossbind::language::read(answer(call)); });
    registry.function("language.choose", [languages, answer](Call call) {
        const Value &asked = call.options()["language"];
        const std::string code = asked.asString("");
        const Value::Array &known = languages.asArray();
        if (!asked.isNull() && std::none_of(known.begin(), known.end(), [&code](const Value &one) { return one.asString("") == code; })) {
            throw std::invalid_argument("crossbind: language.choose takes one of app({ languages }), or null for the system's");
        }
        crossbind::language::choose(code, answer(call));
    });
}
