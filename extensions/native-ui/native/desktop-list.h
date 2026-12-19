#pragma once
#include "options.h"

namespace nativeui {

// Each desktop view keeps one bounded window. Validate the whole update before
// changing its store, and tell the table which positions to invalidate.
struct DesktopList {
    Value::Array rows;
    int64_t first = 0, revision = 0;
    bool before = false, after = false;

    std::string title(size_t index) const {
        const auto &row = rows[index];
        std::string result;
        auto append = [&](const std::string &part) {
            if (part.empty()) return;
            if (!result.empty()) result += "   ";
            result += part;
        };
        if (row["parts"].isNull()) {
            append(row["title"].asString());
            append(row["subtitle"].asString(""));
        } else for (const auto &part : row["parts"].asArray()) {
            const auto &kind = part["type"].asString();
            if (kind == "column") {
                for (const auto &line : part["lines"].asArray()) append(line["text"].asString());
            } else if (kind == "badge") append(part["value"].asString());
        }
        return result;
    }

    // Position in rows, including the fractional offset within the first visible row.
    bool apply(const Value &opts, bool initial, double &position, int &selection, std::vector<size_t> &changed) {
        const auto &batch = opts["rows"].asArray();
        if (!initial && opts["action"].asString() == "rows") {
            if (!patchRows(opts, rows, first, revision)) return false;
            for (const auto &patch : batch) changed.push_back(size_t(patch["index"].asNumber() - first));
            return true;
        }
        if (!initial && opts["action"].asString() == "row") {
            int64_t index = int64_t(opts["index"].asNumber()) - first;
            if (opts["revision"].asNumber() != revision || index < 0 || size_t(index) >= rows.size()
                || batch[0]["id"].asString() != rows[index]["id"].asString()) return false;
            rows[index] = batch[0];
            changed.push_back(size_t(index));
            return true;
        }
        if (!initial && opts["revision"].asNumber() != revision + 1) return false;
        bool replace = initial || opts["replace"].asBool();
        bool older = !initial && opts["older"].asBool();
        size_t trim = replace ? rows.size() : opts["trim"].asNumber();
        if (trim > rows.size() || rows.size() - trim + batch.size() > 450) return false;
        int64_t next = opts["first"].asNumber();
        if (!replace && next != first + (older ? -int64_t(batch.size()) : int64_t(trim))) return false;
        Value::Array updated(rows.begin() + (older ? 0 : trim), rows.end() - (older ? trim : 0));
        updated.insert(older ? updated.begin() : updated.end(), batch.begin(), batch.end());
        std::set<std::string> keys;
        // Keep the selected identity only while it remains in this window.
        // The new position must not be published on a rejected update.
        const bool selected = selection >= 0 && size_t(selection) < rows.size();
        int nextSelection = -1;
        for (size_t i = 0; i < updated.size(); ++i) {
            const auto &key = updated[i]["id"].asString();
            if (!keys.insert(key).second) return false;
            if (selected && rows[selection]["id"].asString() == key) nextSelection = int(i);
        }
        if (replace && opts["edit"].isNull()) position = opts["target"].asNumber();
        else {
            const auto &edit = opts["edit"];
            if (!edit.isNull() && edit["index"].asNumber() < first + std::floor(position))
                position += edit["type"].asString() == "insert" ? 1 : -1;
            position += first - next;
        }
        selection = nextSelection;
        rows.swap(updated);
        first = next;
        revision = opts["revision"].asNumber();
        before = opts["more"].asBool();
        after = opts["newer"].asBool();
        return true;
    }
};
}
