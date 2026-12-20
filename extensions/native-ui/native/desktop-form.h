#pragma once

#include "desktop-list.h"
#include <map>

namespace nativeui {

// GTK and Win32 receive the same page protocol. Keep the submitted snapshot
// stable until validation returns, even when an older change reply arrives.
struct DesktopForm {
    struct Field {
        Value value;
        bool required, hidden = false;
    };
    std::map<std::string, Field> fields;
    Value options, submission;
    std::string error;
    bool awaiting = false;
    int revision = 0;

    explicit DesktopForm(const Value &opts) : options(opts) {
        for (const auto &part : opts["content"].asArray()) {
            const auto &type = part["type"].asString();
            if (type == "input" || type == "toggle")
                fields.emplace(part["id"].asString(), Field{part["value"], type == "input" && part["required"].asBool()});
        }
    }

    Value values() const {
        Value::Object result;
        for (const auto &[id, field] : fields) result.emplace_back(id, field.value);
        return result;
    }

    bool ready() const {
        if (awaiting) return false;
        for (const auto &[id, field] : fields)
            if (field.required && !field.hidden && field.value.asString().find_first_not_of(" \t\r\n\f\v") == std::string::npos)
                return false;
        return true;
    }

    Value change(Value id = {}, Value value = {}) {
        if (!submission.isNull()) return {};
        if (!id.isNull()) fields.at(id.asString()).value = value;
        error.clear();
        awaiting = options["observe"].asBool(false);
        if (!awaiting) return {};
        return Value::Object{{"kind", "change"}, {"revision", ++revision}, {"field", id}, {"values", values()}};
    }

    Value submit(const Value &action) {
        submission = Value::Object{{"action", action}, {"values", values()}};
        awaiting = options["validate"].asBool(false);
        if (!awaiting) return {};
        return Value::Object{{"kind", "validate"}, {"revision", ++revision}, {"action", action}, {"values", submission["values"]}};
    }

    enum class Reply { stale, invalid, refresh, finish };
    Reply reply(const Value &patch) {
        if (!awaiting || options["id"].asString() != patch["id"].asString()
            || revision != patch["revision"].asNumber() || submission.isNull() != (patch["kind"].asString() == "change"))
            return Reply::stale;
        if (!submission.isNull()) {
            awaiting = false;
            if (patch["error"].isNull()) return Reply::finish;
            error = patch["error"].asString();
            submission = {};
            return Reply::refresh;
        }

        // Apply atomically. A bad field must not leave the controls out of sync.
        auto next = fields;
        if (!patch["hidden"].isNull()) {
            for (auto &[id, field] : next) field.hidden = false;
            for (const auto &key : patch["hidden"].asArray()) {
                auto found = next.find(key.asString());
                if (found == next.end()) return Reply::invalid;
                found->second.hidden = true;
            }
        }
        if (!patch["edits"].isNull()) for (const auto &edit : patch["edits"].asArray()) {
            auto found = next.find(edit["id"].asString());
            if (found == next.end() || found->second.value.isBool() != edit["value"].isBool()) return Reply::invalid;
            found->second.value = edit["value"];
        }
        fields.swap(next);
        awaiting = false;
        return Reply::refresh;
    }
};

inline bool hasSheetImage(const Value &opts) {
    for (const auto &part : opts["content"].asArray())
        if (part["type"].asString() == "row" && rowImage(part)) return true;
    return false;
}

inline Value sheetLabel(const Value &part) {
    if (part["type"].asString() == "text") return part["text"];
    if (part["type"].asString() != "row") return part["label"];
    DesktopList summary;
    summary.rows.push_back(part);
    return summary.title(0);
}

inline bool isSheetUpdate(const std::string &method, const Value &opts) {
    return method == "update" && opts["type"].asString("") == "sheet";
}

}  // namespace nativeui
