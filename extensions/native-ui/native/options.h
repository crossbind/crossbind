#pragma once

#include "crossbind/extension.h"

#include <cmath>
#include <set>
#include <stdexcept>

namespace nativeui {
using crossbind::Call;
using crossbind::Value;

inline const std::string &text(const Value &value) {
    const auto &s = value.asString();
    if (s.empty() || s.find('\0') != std::string::npos) throw std::invalid_argument("native-ui: invalid string");
    return s;
}

inline void checkImagePath(const std::string &path) {
    // Only page assets, never URLs, hidden files or relative traversal.
    if (path.size() > 256 || path.find_first_not_of("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_./-") != std::string::npos
        || path.front() == '/' || path.front() == '.' || path.find("//") != std::string::npos || path.find("/.") != std::string::npos)
        throw std::invalid_argument("native-ui: invalid image path");
    auto dot = path.rfind('.');
    auto ext = dot == std::string::npos ? std::string() : path.substr(dot);
    for (char &c : ext) if ('A' <= c && c <= 'Z') c += 'a' - 'A';
    if (ext != ".png" && ext != ".jpg" && ext != ".jpeg") throw std::invalid_argument("native-ui: invalid image format");
}

inline void checkParts(const Value &parts) {
    int columns = 0, images = 0, badges = 0;
    for (const auto &part : parts.asArray()) {
        const auto &type = text(part["type"]);
        if (type == "column" && ++columns <= 2) {
            const auto &lines = part["lines"].asArray();
            if (lines.empty() || lines.size() > 2) throw std::invalid_argument("native-ui: invalid column");
            for (const auto &line : lines) {
                text(line["text"]);
                line["bold"].asBool();
            }
        } else if (type == "badge" && ++badges == 1) {
            text(part["value"]);
        } else if (type == "image" && ++images == 1) {
            checkImagePath(text(part["src"]));
            double radius = part["radius"].asNumber();
            if (!std::isfinite(radius) || radius < 0 || radius > 24) throw std::invalid_argument("native-ui: invalid radius");
        } else throw std::invalid_argument("native-ui: invalid list part");
    }
    if (!columns) throw std::invalid_argument("native-ui: missing list text");
}

inline std::set<std::string> checkRows(const Value &rows, size_t limit, bool embedded = false) {
    std::set<std::string> ids;
    if (rows.asArray().size() > limit) throw std::invalid_argument("native-ui: too many items");
    for (const auto &row : rows.asArray()) {
        if (embedded && !row["parts"].isNull()) checkParts(row["parts"]);
        else {
            text(row["title"]);
            if (embedded) row["subtitle"].asString();
            else if (!row["subtitle"].isNull()) text(row["subtitle"]);
        }
        if (!row["symbol"].isNull()) text(row["symbol"]);
        if (!ids.insert(text(row["id"])).second) throw std::invalid_argument("native-ui: duplicate id");
    }
    return ids;
}

// What the filter of a sheet looks through.
inline std::string bothLines(const Value &row) {
    const auto &title = row["title"].asString();
    return row["subtitle"].isNull() ? title : title + '\n' + row["subtitle"].asString();
}

inline int rowAddress(const Value &value) {
    double n = value.asNumber();
    if (!std::isfinite(n) || n < 0 || n >= 2147483647 || std::floor(n) != n)
        throw std::invalid_argument("native-ui: invalid row address");
    return static_cast<int>(n);
}

inline void checkRowPatches(const Value &options) {
    rowAddress(options["revision"]);
    const auto &batch = options["rows"].asArray();
    if (batch.empty() || batch.size() > 450) throw std::invalid_argument("native-ui: invalid patch count");
    std::set<int> indices;
    std::set<std::string> keys;
    for (const auto &patch : batch) {
        if (!indices.insert(rowAddress(patch["index"])).second || !keys.insert(text(patch["id"])).second)
            throw std::invalid_argument("native-ui: duplicate row patch");
        bool simple = !patch["title"].isNull() || !patch["subtitle"].isNull();
        if (simple != patch["parts"].isNull()) throw std::invalid_argument("native-ui: invalid row patch");
        if (!simple) checkParts(patch["parts"]);
        if (!patch["title"].isNull()) text(patch["title"]);
        if (!patch["subtitle"].isNull()) patch["subtitle"].asString();
    }
}

inline const std::string *rowImage(const Value &row) {
    if (!row["parts"].isNull()) {
        for (const auto &part : row["parts"].asArray())
            if (part["type"].asString() == "image") return &part["src"].asString();
    }
    return nullptr;
}

// Validate against the current window before committing any replacements.
inline bool patchRows(const Value &opts, Value::Array &rows, int64_t first, int64_t revision,
                      bool *imagesChanged = nullptr) {
    if (opts["revision"].asNumber() != revision) return false;
    std::vector<std::pair<size_t, Value>> staged;
    for (const auto &patch : opts["rows"].asArray()) {
        auto index = static_cast<int64_t>(patch["index"].asNumber()) - first;
        if (index < 0 || static_cast<size_t>(index) >= rows.size()) return false;
        const auto &old = rows[index];
        if (patch["id"].asString() != old["id"].asString() || old["parts"].isNull() != patch["parts"].isNull())
            return false;
        Value::Object row{{"id", old["id"]}};
        if (!patch["parts"].isNull()) row.emplace_back("parts", patch["parts"]);
        else for (auto key : {"title", "subtitle"}) row.emplace_back(key, patch[key].isNull() ? old[key] : patch[key]);
        staged.emplace_back(index, std::move(row));
    }
    for (auto &entry : staged) {
        if (imagesChanged && !*imagesChanged) {
            auto before = rowImage(rows[entry.first]), after = rowImage(entry.second);
            *imagesChanged = before && after ? *before != *after : before != after;
        }
        rows[entry.first] = std::move(entry.second);
    }
    return true;
}

inline void checkSheetContent(const Value &options) {
    if (!options["observe"].isNull() || !options["validate"].isNull()) {
        text(options["id"]);
        options["observe"].asBool();
        options["validate"].asBool();
    }
    const auto &parts = options["content"].asArray();
    if (parts.empty() || parts.size() > 64 || !options["items"].isNull() || !options["searchPlaceholder"].isNull())
        throw std::invalid_argument("native-ui: invalid sheet content");
    std::set<std::string> ids;
    bool button = false;
    for (const auto &part : parts) {
        const auto &type = text(part["type"]);
        if (type == "row") {
            text(part["id"]);
            checkParts(part["parts"]);
        } else if (type == "text") {
            text(part["text"]);
            part["bold"].asBool();
        } else {
            const auto &id = text(part["id"]);
            if (id == "__proto__" || id.find('\x01') != std::string::npos || !ids.insert(id).second)
                throw std::invalid_argument("native-ui: invalid or duplicate id");
            text(part["label"]);
            if (type == "button") button = true;
            else if (type == "toggle") part["value"].asBool();
            else if (type == "input") {
                if (part["value"].asString().find('\0') != std::string::npos)
                    throw std::invalid_argument("native-ui: invalid input value");
                part["required"].asBool();
            } else throw std::invalid_argument("native-ui: invalid sheet part");
        }
    }
    if (!ids.empty() && !button) throw std::invalid_argument("native-ui: missing sheet button");
}

inline void checkSheetUpdate(const Value &options) {
    const auto &kind = text(options["kind"]);
    double revision = options["revision"].asNumber();
    if (!std::isfinite(revision) || revision < 1 || revision > 2147483647 || revision != std::floor(revision))
        throw std::invalid_argument("native-ui: invalid sheet revision");
    if (kind == "validate") {
        if (!options["error"].isNull()) text(options["error"]);
        return;
    }
    if (kind != "change") throw std::invalid_argument("native-ui: invalid sheet command");
    for (auto key : {"edits", "hidden"}) {
        if (options[key].isNull()) continue;
        const auto &entries = options[key].asArray();
        if (entries.size() > 64) throw std::invalid_argument("native-ui: too many changes");
        std::set<std::string> ids;
        for (const auto &entry : entries) {
            bool edit = std::string_view(key) == "edits";
            if (!ids.insert(text(edit ? entry["id"] : entry)).second)
                throw std::invalid_argument("native-ui: duplicate field");
            if (edit && !entry["value"].isBool() && entry["value"].asString().find('\0') != std::string::npos)
                throw std::invalid_argument("native-ui: invalid sheet value");
        }
    }
}

struct SheetOptions {
    bool medium = true, large = true, startLarge = false;

    explicit SheetOptions(const Value &options) {
        if (!options["detents"].isNull()) {
            const auto &steps = options["detents"].asArray();
            medium = !steps.empty() && text(steps.front()) == "medium";
            large = !steps.empty() && text(steps.back()) == "large";
            if (steps.empty() || steps.size() != size_t(medium + large))
                throw std::invalid_argument("native-ui: invalid detents");
        }
        startLarge = !medium;
        if (!options["initialDetent"].isNull()) {
            const auto &initial = text(options["initialDetent"]);
            if (medium && initial == "medium") startLarge = false;
            else if (large && initial == "large") startLarge = true;
            else throw std::invalid_argument("native-ui: invalid initialDetent");
        }
        if (!options["searchPlaceholder"].isNull()) text(options["searchPlaceholder"]);
    }
};

inline void checkStackField(const std::string &key, const Value &value) {
    if (key == "direction") {
        const auto &axis = text(value);
        if (axis != "horizontal" && axis != "vertical") throw std::invalid_argument("native-ui: invalid stack direction");
    } else {
        double size = value.asNumber();
        if (!std::isfinite(size) || size < 0 || size > 128) throw std::invalid_argument("native-ui: invalid stack size");
    }
}

inline void checkTreeRadius(const Value &value) {
    double radius = value.asNumber();
    if (!std::isfinite(radius) || radius < 0 || radius > 24) throw std::invalid_argument("native-ui: invalid radius");
}

inline bool isTreeControl(const std::string &type) {
    return type == "button" || type == "switch" || type == "input" || type == "slider" || type == "picker" || type == "date"
        || type == "segments" || type == "stepper" || type == "search" || type == "menu" || type == "contextMenu";
}

inline int stepNumber(const Value &value) {
    double n = value.asNumber();
    if (!std::isfinite(n) || std::abs(n) > 1e9 || n != std::floor(n))
        throw std::invalid_argument("native-ui: invalid stepper number");
    return int(n);
}

inline void checkScrollHeight(const Value &value) {
    double height = value.asNumber();
    if (!std::isfinite(height) || height < 1 || height > 32768) throw std::invalid_argument("native-ui: invalid scroll height");
}

inline void checkTreeValue(const std::string &type, const Value &value) {
    if (type == "switch" || type == "activity") value.asBool();
    else if (type == "stepper") stepNumber(value);
    else if (type == "slider" || type == "progress") {
        double n = value.asNumber();
        if (!std::isfinite(n) || n < 0 || n > 1) throw std::invalid_argument("native-ui: invalid fraction");
    } else if (type == "input" || type == "search") {
        if (value.asString().find_first_of("\r\n\0", 0, 3) != std::string::npos)
            throw std::invalid_argument("native-ui: invalid single-line text");
    } else if (type == "picker" || type == "segments") text(value);
    else if (type == "date") {
        const auto &s = text(value);
        if (s.size() != 10 || s[4] != '-' || s[7] != '-' || s.find_first_not_of("0123456789-") != std::string::npos
            || s.find('-') != 4 || s.find('-', 5) != 7 || s.find('-', 8) != std::string::npos)
            throw std::invalid_argument("native-ui: invalid date");
        int year = std::stoi(s.substr(0, 4)), month = std::stoi(s.substr(5, 2)), day = std::stoi(s.substr(8));
        bool leap = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
        int days[] = {0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > days[month])
            throw std::invalid_argument("native-ui: invalid date");
    } else throw std::invalid_argument("native-ui: invalid control value");
}

inline void checkLayout(const Value &layout, const std::string &type, bool root) {
    const bool group = type == "stack" || type == "scroll";
    std::set<std::string> fields;
    for (const auto &[key, value] : layout.asObject()) {
        if (!fields.insert(key).second) throw std::invalid_argument("native-ui: duplicate layout field");
        if (!root && (key == "width" || (key == "height" && type != "scroll") || key == "flex")) {
            double n = value.asNumber();
            if (std::isfinite(n) && (key == "flex" ? n >= 0 && n <= 1000 : n >= 1 && n <= 32768)) continue;
        } else if (group && (key == "alignItems" || key == "justifyContent")) {
            const auto &mode = text(value);
            if (mode == "start" || mode == "center" || mode == "end"
                || (key == "alignItems" ? mode == "stretch" : mode == "space-between")) continue;
        }
        throw std::invalid_argument("native-ui: invalid layout field");
    }
}

inline void checkAppearance(const Value &style, const std::string &type) {
    const bool typography = type == "text" || type == "input" || type == "switch" || type == "button" || type == "picker";
    std::set<std::string> seen;
    for (const auto &[key, value] : style.asObject()) {
        if (!seen.insert(key).second) throw std::invalid_argument("native-ui: duplicate appearance field");
        if (key == "backgroundColor" || key == "backgroundColorDark" || key == "borderColor" || key == "borderColorDark"
            || (typography && (key == "color" || key == "colorDark"))) {
            const auto &hex = value.asString();
            if ((hex.size() != 7 && hex.size() != 9) || hex.front() != '#'
                || hex.find_first_not_of("0123456789abcdefABCDEF", 1) != std::string::npos)
                throw std::invalid_argument("native-ui: invalid color");
            continue;
        }
        if (value.isNumber()) {
            double n = value.asNumber();
            if (std::isfinite(n) && n >= 0 && (
                (key == "opacity" && n <= 1) || (key == "shadow" && n <= 32)
                || (key == "borderRadius" && n <= 1024) || (key == "borderWidth" && n <= 64)
                || (typography && key == "fontSize" && n >= 1 && n <= 256)
                || (typography && key == "fontWeight" && n >= 100 && n <= 900 && std::fmod(n, 100) == 0))) continue;
        }
        throw std::invalid_argument("native-ui: invalid appearance field");
    }
    if (seen.count("borderWidth") != seen.count("borderColor"))
        throw std::invalid_argument("native-ui: incomplete border");
    for (const std::string key : {"color", "backgroundColor", "borderColor"})
        if (seen.count(key + "Dark") && !seen.count(key)) throw std::invalid_argument("native-ui: missing light color");
}

inline void checkAccessibility(const Value &info, const std::string &type, bool &focused) {
    if (type == "stack" || type == "scroll") throw std::invalid_argument("native-ui: unexpected accessibility group");
    auto name = [](const Value &value) -> const std::string & {
        const auto &s = text(value);
        if (s.find_first_not_of(" \t\n\r\f\v") == std::string::npos)
            throw std::invalid_argument("native-ui: empty accessibility string");
        return s;
    };
    std::set<std::string> fields;
    for (const auto &[key, value] : info.asObject()) {
        if (!fields.insert(key).second) throw std::invalid_argument("native-ui: duplicate accessibility field");
        if (key == "label" || key == "hint") name(value);
        else if (key == "focus" && value.asBool() && !focused) focused = true;
        else if (key == "role" && type == "text" && text(value) == "heading") continue;
        else if (key == "selected" && type == "button" && value.asBool()) continue;
        else if (key == "actions" && type == "button") {
            const auto &actions = value.asArray();
            if (actions.size() > 8) throw std::invalid_argument("native-ui: too many accessibility actions");
            std::set<std::string> names;
            for (const auto &action : actions)
                if (!names.insert(name(action)).second) throw std::invalid_argument("native-ui: duplicate accessibility action");
        } else throw std::invalid_argument("native-ui: invalid accessibility field");
    }
}

inline void checkChanges(const Value &options, double revision) {
    double base = options["base"].asNumber();
    const auto &changes = options["changes"].asArray();
    if (!options["tree"].isNull() || !std::isfinite(base) || base != std::floor(base) || base < 0 || base >= revision
        || changes.empty() || changes.size() > 256) throw std::invalid_argument("native-ui: invalid tree update");
    int last = 0;
    bool focused = false;
    for (const auto &change : changes) {
        double index = change["index"].asNumber();
        if (!std::isfinite(index) || index != std::floor(index) || index <= last || index > 256)
            throw std::invalid_argument("native-ui: invalid tree index");
        last = int(index);
        const auto &type = text(change["type"]);
        const bool control = isTreeControl(type);
        const bool indicator = type == "progress" || type == "activity";
        if (!control && type != "stack" && type != "scroll" && type != "image" && type != "text" && !indicator)
            throw std::invalid_argument("native-ui: unknown renderer component");
        std::set<std::string> fields;
        for (const auto &[key, value] : change.asObject()) {
            if (!fields.insert(key).second) throw std::invalid_argument("native-ui: duplicate tree field");
            if (key == "index" || key == "type") continue;
            if (key == "appearance") checkAppearance(value, type);
            else if (key == "accessibility") checkAccessibility(value, type, focused);
            else if (key == "layout") checkLayout(value, type, last == 1);
            else if (type == "stack" && (key == "direction" || key == "spacing" || key == "padding")) checkStackField(key, value);
            else if (type == "scroll" && (key == "spacing" || key == "padding")) checkStackField(key, value);
            else if (type == "scroll" && key == "height") checkScrollHeight(value);
            else if ((type == "input" || type == "search") && (key == "placeholder" || key == "expected")) checkTreeValue(type, value);
            else if (key == "value") checkTreeValue(type, value);
            else if ((type == "text" && key == "text") || ((control || indicator) && key == "label")) text(value);
            else if ((type == "text" && key == "bold") || (control && key == "disabled"))
                value.asBool();
            else if (type == "image" && key == "src") checkImagePath(text(value));
            else if (type == "image" && key == "radius") checkTreeRadius(value);
            else if (type == "image" && key == "label") value.asString();
            else throw std::invalid_argument("native-ui: invalid tree field");
        }
        if (fields.size() <= 2) throw std::invalid_argument("native-ui: empty tree change");
        if ((type == "input" || type == "search") && fields.count("expected") != fields.count("value"))
            throw std::invalid_argument("native-ui: missing input counterpart");
    }
}

inline void checkTree(const Value &options, bool update = false) {
    if (!options["animationDuration"].isNull()) {
        double ms = options["animationDuration"].asNumber();
        if (!update || !std::isfinite(ms) || ms < 0 || ms > 3000 || ms != std::floor(ms))
            throw std::invalid_argument("native-ui: invalid animation duration");
    }
    if (!options["animationCurve"].isNull() && (options["animationCurve"].asString() != "spring"
        || options["animationDuration"].asNumber(0) <= 0)) throw std::invalid_argument("native-ui: invalid animation curve");
    double revision = options["revision"].asNumber();
    if (!std::isfinite(revision) || revision < 0 || revision > 2147483647 || revision != std::floor(revision))
        throw std::invalid_argument("native-ui: invalid tree revision");
    if (!options["changes"].isNull() || !options["base"].isNull()) {
        if (!update) throw std::invalid_argument("native-ui: expected a full tree");
        return checkChanges(options, revision);
    }
    int count = 0;
    std::set<std::string> dragIds;
    bool focused = false;
    auto visit = [&](auto &self, const Value &node, int depth) -> void {
        if (++count > 256 || depth > 16) throw std::invalid_argument("native-ui: renderer tree too large");
        text(node["key"]);
        const auto &type = text(node["type"]);
        if (depth == 1 && type != "stack") throw std::invalid_argument("native-ui: expected a root stack");
        if (!node["layout"].isNull()) checkLayout(node["layout"], type, depth == 1);
        if (!node["appearance"].isNull()) checkAppearance(node["appearance"], type);
        if (!node["accessibility"].isNull()) checkAccessibility(node["accessibility"], type, focused);
        for (auto key : {"swipe", "longPress", "drop"})
            if (!node[key].isNull() && (type != "button" || !node[key].asBool()))
                throw std::invalid_argument("native-ui: invalid gesture");
        if (!node["dragId"].isNull() && (type != "button" || !node["longPress"].isNull()
            || !dragIds.insert(text(node["dragId"])).second)) throw std::invalid_argument("native-ui: invalid dragId");
        if (!node["expected"].isNull()) throw std::invalid_argument("native-ui: input expectation only valid in updates");
        if (!isTreeControl(type) && !node["event"].isNull()) throw std::invalid_argument("native-ui: unexpected event address");
        if (type == "stack" || type == "scroll") {
            if (type == "stack") checkStackField("direction", node["direction"]);
            else {
                if (!node["direction"].isNull()) throw std::invalid_argument("native-ui: scroll views are vertical");
                if (!node["height"].isNull() || node["layout"]["flex"].asNumber(0) <= 0)
                    checkScrollHeight(node["height"]);
            }
            for (auto key : {"spacing", "padding"}) checkStackField(key, node[key]);
            std::set<std::string> keys;
            for (const auto &child : node["children"].asArray()) {
                if (!keys.insert(text(child["key"])).second) throw std::invalid_argument("native-ui: duplicate sibling key");
                self(self, child, depth + 1);
            }
        } else if (type == "text") {
            text(node["text"]);
            node["bold"].asBool();
        } else if (type == "image") {
            checkImagePath(text(node["src"]));
            checkTreeRadius(node["radius"]);
            node["label"].asString();
        } else if (type == "progress" || type == "activity") {
            text(node["label"]);
            checkTreeValue(type, node["value"]);
        } else if (isTreeControl(type)) {
            text(node["label"]);
            node["disabled"].asBool();
            if (node["event"].asNumber() != count) throw std::invalid_argument("native-ui: invalid event address");
            const bool menu = type == "menu" || type == "contextMenu";
            if (type != "button" && !menu) checkTreeValue(type, node["value"]);
            if (type == "input" || type == "search") checkTreeValue(type, node["placeholder"]);
            if (type == "stepper") {
                int lo = stepNumber(node["min"]), hi = stepNumber(node["max"]), step = stepNumber(node["step"]);
                int n = stepNumber(node["value"]);
                if (step <= 0 || lo >= hi || (hi - lo) % step || n < lo || n > hi || (n - lo) % step)
                    throw std::invalid_argument("native-ui: invalid stepper range");
            }
            if (type == "picker" || type == "segments" || menu) {
                const auto &items = node["items"].asArray();
                if (items.empty() || items.size() > 100) throw std::invalid_argument("native-ui: invalid picker size");
                std::set<std::string> choices;
                for (const auto &item : items)
                    if (!choices.insert(text(item)).second) throw std::invalid_argument("native-ui: duplicate picker item");
                if (!menu && !choices.count(text(node["value"]))) throw std::invalid_argument("native-ui: invalid picker selection");
            }
        } else throw std::invalid_argument("native-ui: unknown renderer component");
    };
    visit(visit, options["tree"], 1);
}

inline void checkBars(const Value &options, bool needsTitle = true) {
    if (needsTitle || !options["title"].asString().empty()) text(options["title"]);
    auto ids = checkRows(options["tabs"], 5);
    if (!ids.empty() && !ids.count(text(options["selected"]))) throw std::invalid_argument("native-ui: unknown tab");
    checkRows(options["actions"], 3);
    if (!options["accent"].isNull()) checkAppearance(options["accent"], "text");
}

// Raw invoke() calls have to meet the same constraints as the page helper.
template <typename Dispatch>
void install(crossbind::Registry &registry, Dispatch dispatch) {
    for (std::string method : {"controls", "bars", "feedback", "keyboard", "dismiss", "refresh", "refreshed", "actions", "sheet", "list",
                               "mount", "resize", "update"}) {
        registry.function("native-ui." + method, [method, dispatch](Call call) {
            const auto &options = call.options();
            if (method == "mount" || method == "resize" || method == "update") {
                text(options["id"]);
                const auto type = options["type"].asString("");
                if (!options["screenId"].isNull()) {
                    text(options["screenId"]);
                    if ((type != "tree" && type != "list") || method == "resize")
                        throw std::invalid_argument("native-ui: invalid screen slot");
                } else if (type == "screen") {
                    if (method == "resize") throw std::invalid_argument("native-ui: native screens manage their own layout");
                    if (method == "mount") options["hasList"].asBool();
                    if (method == "update" && !options["visible"].isNull()) options["visible"].asBool();
                    else checkBars(options);
                    return dispatch(method, std::move(call));
                } else if (method != "update") {
                    for (const char *key : {"x", "y", "width", "height"}) {
                        double n = options[key].asNumber();
                        if (!std::isfinite(n) || std::abs(n) > 32768) throw std::invalid_argument("native-ui: invalid frame");
                    }
                }
                if (options["type"].asString("") == "tree") {
                    if (method != "resize") checkTree(options, method == "update");
                } else if (method == "update" && options["type"].asString("") == "sheet") {
                    checkSheetUpdate(options);
                } else if (options["type"].isString() && options["type"].asString() == "list") {
                    if (method == "update" && text(options["action"]) == "rows") {
                        checkRowPatches(options);
                    } else if (method == "update" && text(options["action"]) == "row") {
                        rowAddress(options["index"]);
                        rowAddress(options["revision"]);
                        if (checkRows(options["rows"], 1, true).empty())
                            throw std::invalid_argument("native-ui: missing row");
                    } else if (method != "resize") {
                        if (method == "mount") {
                            text(options["label"]);
                            if (!options["actions"].isNull()) checkRows(options["actions"], 3);
                        }
                        else if (text(options["action"]) != "window") throw std::invalid_argument("native-ui: invalid list command");
                        const auto &edit = options["edit"];
                        if (!edit.isNull()) {
                            const auto &type = text(edit["type"]);
                            double index = edit["index"].asNumber();
                            if (method != "update" || !options["replace"].asBool() || (type != "insert" && type != "remove")
                                || !std::isfinite(index) || index < 0 || index >= 2147483647 || std::floor(index) != index)
                                throw std::invalid_argument("native-ui: invalid list change");
                        }
                        checkRows(options["rows"], edit.isNull() ? 150 : 450, true);
                        auto integer = [&](const char *key, double min, double max) {
                            double n = options[key].asNumber();
                            if (!std::isfinite(n) || std::floor(n) != n || n < min || n > max)
                                throw std::invalid_argument("native-ui: invalid list range");
                        };
                        const auto size = options["rows"].asArray().size();
                        integer("first", 0, 2147483647.0 - size);
                        const bool replace = method == "mount" || options["replace"].asBool();
                        if (replace) integer("target", 0, size ? size - 1 : 0);
                        else integer("target", -1, -1);
                        integer("revision", 0, 2147483647);
                        options["more"].asBool();
                        options["newer"].asBool();
                        if (method == "update") {
                            integer("trim", 0, 150);
                            options["older"].asBool();
                        }
                    }
                } else if (method == "mount") {
                    if (text(options["type"]) != "text") throw std::invalid_argument("native-ui: unknown view");
                    text(options["label"]);
                    options["value"].asString();
                    options["placeholder"].asString();
                } else if (method == "update") {
                    auto &action = text(options["action"]);
                    if (action == "set") options["text"].asString();
                    else if (action != "focus" && action != "blur" && action != "submit")
                        throw std::invalid_argument("native-ui: invalid command");
                }
            } else if (method == "controls") {
                // Tabs alone take no top bar.
                checkBars(options, options["tabs"].asArray().empty() || !options["actions"].asArray().empty());
                if (!options["keyboardResize"].isNull()) options["keyboardResize"].asBool();
            } else if (method == "bars") {
                if (!options["selected"].isNull()) text(options["selected"]);
                if (!options["hidden"].isNull()) options["hidden"].asBool();
            } else if (method == "actions" || method == "sheet" || method == "list") {
                text(options["title"]);
                if (method == "sheet") (void)SheetOptions(options);
                if (method == "sheet" && !options["content"].isNull()) checkSheetContent(options);
                else if (checkRows(options["items"], method == "actions" ? 10 : 20000).empty()) {
                    throw std::invalid_argument("native-ui: empty list");
                }
            } else if (method == "feedback") {
                static const std::set<std::string> kinds = {"selection", "light", "medium", "heavy", "success", "warning", "error"};
                if (!kinds.count(text(options["kind"]))) throw std::invalid_argument("native-ui: invalid feedback");
            }
            dispatch(method, std::move(call));
        });
    }
}
}  // namespace nativeui
