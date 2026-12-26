// The extension's words in the language the app's page shows: the questions, the menus and the messages this extension
// writes itself, keyed by their English, which stands for one the page gave none for (preview.setWords).
#include "preview.h"

#include <mutex>

namespace preview {
namespace {

std::mutex wordsMutex;
std::map<std::string, std::string> words;
std::string language = "en";

void setWords(crossbind::Call call) {
    std::map<std::string, std::string> given;
    if (call.options()["words"].isObject()) {
        for (const auto &[english, own] : call.options()["words"].asObject()) given[english] = textOf(own);
    }
    {
        std::lock_guard<std::mutex> lock(wordsMutex);
        words = std::move(given);
        language = textOf(call.options()["language"]);
    }
#if defined(__ANDROID__)
    crossbind::android::callJava("preview", "words", {{"words", call.options()["words"]}}, [call](Failure failure, Value) {
        if (failure) call.reject(*failure);
        else call.resolve();
    });
#else
    call.resolve();
#endif
}

}  // namespace

std::string said(const std::string &english, const std::map<std::string, std::string> &values) {
    std::string text = english;
    {
        std::lock_guard<std::mutex> lock(wordsMutex);
        if (const auto own = words.find(english); own != words.end()) text = own->second;
    }
    std::string out;
    for (std::size_t at = 0; at < text.size();) {
        const std::size_t open = text.find('{', at);
        const std::size_t close = open == std::string::npos ? open : text.find('}', open);
        if (close == std::string::npos) return out + text.substr(at);
        const auto value = values.find(text.substr(open + 1, close - open - 1));
        out += text.substr(at, open - at) + (value == values.end() ? text.substr(open, close - open + 1) : value->second);
        at = close + 1;
    }
    return out;
}

std::string saidList(const std::vector<std::string> &items) {
    std::string list;
    for (std::size_t i = 0; i < items.size(); i += 1) {
        if (i == 0) list = items[i];
        else if (i + 1 == items.size()) list = said("{list} and {item}", {{"list", list}, {"item", items[i]}});
        else list = said("{list}, {item}", {{"list", list}, {"item", items[i]}});
    }
    return list;
}

std::string wordsLanguage() {
    std::lock_guard<std::mutex> lock(wordsMutex);
    return language;
}

void addWords(crossbind::Registry &registry) { registry.function("preview.setWords", setWords); }

}  // namespace preview
