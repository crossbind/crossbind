// Link with the app host's extension.cpp object for the real crossbind::Value implementation.
#include "../native/desktop-form.h"
#include <cassert>

using nativeui::DesktopForm;
using nativeui::Value;
using Object = Value::Object;
using Array = Value::Array;
using Reply = DesktopForm::Reply;

int main() {
    const Value content = Array{
        Object{{"type", "input"}, {"id", "name"}, {"label", "Name"}, {"value", " "}, {"required", true}},
        Object{{"type", "toggle"}, {"id", "share"}, {"label", "Share"}, {"value", false}},
        Object{{"type", "button"}, {"id", "save"}, {"label", "Save"}},
    };
    Value opts = Object{{"id", "form"}, {"content", content}, {"observe", true}, {"validate", true}};
    nativeui::checkSheetContent(opts);
    DesktopForm form(opts);
    assert(!form.ready());
    auto open = form.change();
    assert(open["field"].isNull() && open["revision"].asNumber() == 1);
    auto edit = form.change("share", true);
    assert(edit["values"]["share"].asBool() && !form.ready());

    auto reply = [&](Object patch) {
        Value data(std::move(patch));
        nativeui::checkSheetUpdate(data);
        return form.reply(data);
    };
    assert(reply({{"id", "form"}, {"revision", 1}, {"kind", "change"}}) == Reply::stale);
    assert(reply({{"id", "other"}, {"revision", 2}, {"kind", "change"}}) == Reply::stale);
    assert(reply({{"id", "form"}, {"revision", 2}, {"kind", "validate"}}) == Reply::stale);
    assert(reply({{"id", "form"}, {"revision", 2}, {"kind", "change"}, {"hidden", Array{"name"}},
        {"edits", Array{Object{{"id", "share"}, {"value", "wrong"}}}}}) == Reply::invalid);
    assert(!form.fields.at("name").hidden);
    assert(reply({{"id", "form"}, {"revision", 2}, {"kind", "change"}, {"hidden", Array{"name"}}}) == Reply::refresh);
    assert(form.ready() && form.values()["name"].asString() == " ");
    assert(reply({{"id", "form"}, {"revision", 2}, {"kind", "change"}}) == Reply::stale);
    assert(form.submit("save")["kind"].asString() == "validate");
    assert(form.change("name", "late").isNull());
    assert(form.values()["name"].asString() == " ");
    assert(reply({{"id", "form"}, {"revision", 3}, {"kind", "validate"}, {"error", "Try again"}}) == Reply::refresh);
    assert(form.error == "Try again" && form.ready());
    form.change("share", false);
    assert(form.error.empty());
    assert(reply({{"id", "form"}, {"revision", 4}, {"kind", "change"}, {"hidden", Array{}},
        {"edits", Array{Object{{"id", "name"}, {"value", "Çınar"}}}}}) == Reply::refresh);
    assert(!form.fields.at("name").hidden && form.ready());
    form.submit("save");
    assert(reply({{"id", "form"}, {"revision", 5}, {"kind", "validate"}}) == Reply::finish);
    assert(form.submission["action"].asString() == "save");
    assert(form.submission["values"]["name"].asString() == "Çınar");

    DesktopForm plain(Object{{"content", content}});
    assert(plain.change().isNull() && !plain.ready());
    assert(plain.change("name", "Oak").isNull() && plain.ready());
    assert(plain.submit("save").isNull() && plain.submission["values"]["name"].asString() == "Oak");
}
