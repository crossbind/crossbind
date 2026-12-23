#include "desktop-tree.h"
#include "desktop-list.h"
#include "desktop-form.h"
#include "crossbind/app.h"
#include <filesystem>
#include <fcntl.h>
#include <sys/stat.h>
#include <unistd.h>
#include <map>
#include <gtk/gtk.h>

namespace {
using nativeui::Call;
using nativeui::Value;

struct Button {
    Call call;
    Value event;
};

void clicked(GtkButton *sender, gpointer data) {
    if (GTK_IS_TOGGLE_BUTTON(sender) && !gtk_toggle_button_get_active(GTK_TOGGLE_BUTTON(sender))) return;
    auto &item = *static_cast<Button *>(data);
    item.call.send(item.event);
}

void releaseOnCancel(Call call, GtkWidget *widget) {
    std::shared_ptr<GWeakRef> weak(new GWeakRef, [](GWeakRef *ref) {
        g_weak_ref_clear(ref);
        delete ref;
    });
    g_weak_ref_init(weak.get(), widget);
    call.onCancel([weak] {
        crossbind::onMainThread([weak] {
            if (auto *current = GTK_WIDGET(g_weak_ref_get(weak.get()))) {
                gtk_widget_destroy(current);
                g_object_unref(current);
            }
        });
    });
}

struct Choices {
    Call call;
    GtkTreeView *table;
};

gboolean matches(GtkTreeModel *model, GtkTreeIter *iter, gpointer data) {
    const char *query = gtk_entry_get_text(GTK_ENTRY(data));
    if (!*query) return TRUE;
    char *lines = nullptr;
    gtk_tree_model_get(model, iter, 0, &lines, -1);
    gboolean show = g_str_match_string(query, lines, TRUE);
    g_free(lines);
    return show;
}

void respond(GtkDialog *dialog, int response, gpointer data) {
    auto &state = *static_cast<Choices *>(data);
    Value result;
    if (response == GTK_RESPONSE_ACCEPT) {
        GtkTreeModel *model = nullptr;
        GtkTreeIter iter;
        if (!gtk_tree_selection_get_selected(gtk_tree_view_get_selection(state.table), &model, &iter)) return;
        unsigned index;
        gtk_tree_model_get(model, &iter, 1, &index, -1);
        result = state.call.options()["items"].asArray().at(index)["id"];
    }
    auto call = state.call;
    gtk_widget_destroy(GTK_WIDGET(dialog));
    call.resolve(result);
}

void buildSheet(Call call, GtkWidget *dialog, GtkWidget *content);

// Never nest gtk_dialog_run inside the host event loop. A page cancellation
// must still be able to release the window while it is waiting for a choice.
void choose(Call call) {
    const auto host = crossbind::windowOf(call.page().windowId());
    if (!host || host->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    GtkWindow *parent = GTK_WINDOW(host->native());
    if (g_object_get_data(G_OBJECT(parent), "cb-ui-choices")) return call.reject("native-ui: chooser already open");
    const auto &opts = call.options();
    const bool sheet = call.name() == "native-ui.sheet";
    const bool form = sheet && !opts["content"].isNull();
    if (form && nativeui::hasSheetImage(opts)) return call.reject("native-ui: unsupported row image");
    GtkWidget *dialog = gtk_dialog_new_with_buttons(opts["title"].asString().c_str(), parent,
        GtkDialogFlags(GTK_DIALOG_MODAL | GTK_DIALOG_DESTROY_WITH_PARENT),
        "_Cancel", GTK_RESPONSE_CANCEL, nullptr);
    g_object_set_data(G_OBJECT(parent), "cb-ui-choices", dialog);
    g_signal_connect_object(dialog, "destroy", G_CALLBACK(+[](GtkWidget *widget, gpointer host) {
        if (g_object_get_data(G_OBJECT(host), "cb-ui-choices") == widget)
            g_object_set_data(G_OBJECT(host), "cb-ui-choices", nullptr);
    }), parent, GConnectFlags(0));
    gtk_window_set_default_size(GTK_WINDOW(dialog), 420, sheet ? (nativeui::SheetOptions(opts).startLarge ? 580 : 380) : 480);
    GtkWidget *content = gtk_dialog_get_content_area(GTK_DIALOG(dialog));
    gtk_container_set_border_width(GTK_CONTAINER(content), 10);
    if (form) return buildSheet(call, dialog, content);
    gtk_dialog_add_button(GTK_DIALOG(dialog), "_Select", GTK_RESPONSE_ACCEPT);
    gtk_dialog_set_default_response(GTK_DIALOG(dialog), GTK_RESPONSE_ACCEPT);
    GtkWidget *search = gtk_search_entry_new();
    gtk_entry_set_placeholder_text(GTK_ENTRY(search), sheet ? opts["searchPlaceholder"].asString("Search").c_str() : "Search");
    gtk_box_pack_start(GTK_BOX(content), search, FALSE, FALSE, 4);
    GtkListStore *store = gtk_list_store_new(3, G_TYPE_STRING, G_TYPE_UINT, G_TYPE_STRING);
    unsigned index = 0;
    for (const auto &row : opts["items"].asArray()) {
        const auto &title = row["title"].asString();
        char *markup = row["subtitle"].isNull() ? g_markup_escape_text(title.c_str(), -1)
            : g_markup_printf_escaped("%s\n<small><span alpha='65%%'>%s</span></small>", title.c_str(), row["subtitle"].asString().c_str());
        gtk_list_store_insert_with_values(store, nullptr, -1, 0, nativeui::bothLines(row).c_str(), 1, index++, 2, markup, -1);
        g_free(markup);
    }
    auto *model = gtk_tree_model_filter_new(GTK_TREE_MODEL(store), nullptr);
    g_object_unref(store);
    gtk_tree_model_filter_set_visible_func(GTK_TREE_MODEL_FILTER(model), matches, g_object_ref(search), g_object_unref);
    GtkWidget *tree = gtk_tree_view_new_with_model(model);
    auto *table = GTK_TREE_VIEW(tree);
    gtk_tree_view_set_headers_visible(table, FALSE);
    gtk_tree_view_insert_column_with_attributes(table, -1, opts["title"].asString().c_str(),
        gtk_cell_renderer_text_new(), "markup", 2, nullptr);
    g_signal_connect_object(search, "changed", G_CALLBACK(+[](GtkEditable *, gpointer filter) {
        gtk_tree_model_filter_refilter(GTK_TREE_MODEL_FILTER(filter));
    }), model, GConnectFlags(0));
    g_object_unref(model);
    g_signal_connect_object(tree, "row-activated", G_CALLBACK(+[](GtkTreeView *, GtkTreePath *, GtkTreeViewColumn *, gpointer dialog) {
        gtk_dialog_response(GTK_DIALOG(dialog), GTK_RESPONSE_ACCEPT);
    }), dialog, GConnectFlags(0));
    GtkWidget *scroll = gtk_scrolled_window_new(nullptr, nullptr);
    gtk_container_add(GTK_CONTAINER(scroll), tree);
    gtk_box_pack_start(GTK_BOX(content), scroll, TRUE, TRUE, 4);
    g_signal_connect_data(dialog, "response", G_CALLBACK(respond), new Choices{call, table},
        [](gpointer data, GClosure *) { delete static_cast<Choices *>(data); }, GConnectFlags(0));
    releaseOnCancel(call, dialog);
    gtk_widget_show_all(dialog);
    gtk_widget_grab_focus(search);
}

GtkWidget *makeBar(Call call, const Value &options, bool side = false) {
    GtkWidget *bar = gtk_box_new(side ? GTK_ORIENTATION_VERTICAL : GTK_ORIENTATION_HORIZONTAL, 8);
    gtk_widget_set_name(bar, "cb-ui-bar");
    gtk_container_set_border_width(GTK_CONTAINER(bar), 6);
    GtkWidget *heading = gtk_label_new(options["title"].asString().c_str());
    gtk_label_set_ellipsize(GTK_LABEL(heading), PANGO_ELLIPSIZE_END);
    gtk_label_set_xalign(GTK_LABEL(heading), 0);
    gtk_box_pack_start(GTK_BOX(bar), heading, !side, TRUE, 4);
    GtkRadioButton *group = nullptr;
    for (bool tab : {true, false}) {
        for (const auto &row : options[tab ? "tabs" : "actions"].asArray()) {
            const char *title = row["title"].asString().c_str();
            GtkWidget *button = tab ? gtk_radio_button_new_with_label_from_widget(group, title)
                                    : gtk_button_new_with_label(title);
            if (tab) {
                group = GTK_RADIO_BUTTON(button);
                gtk_toggle_button_set_mode(GTK_TOGGLE_BUTTON(button), FALSE);
                if (row["id"].asString() == options["selected"].asString())
                    gtk_toggle_button_set_active(GTK_TOGGLE_BUTTON(button), TRUE);
            }
            auto *item = new Button{call, Value::Object{{"kind", tab ? "tab" : "action"}, {"id", row["id"]}}};
            g_signal_connect_data(button, "clicked", G_CALLBACK(clicked), item,
                [](gpointer data, GClosure *) { delete static_cast<Button *>(data); }, GConnectFlags(0));
            gtk_box_pack_start(GTK_BOX(bar), button, FALSE, FALSE, 0);
        }
    }
    return bar;
}

#include "gtk-anchors.h"
#include "gtk-sheet.h"

void buildSheet(Call call, GtkWidget *dialog, GtkWidget *content) {
    auto *sheet = new GtkSheet(call, dialog);
    g_object_set_data_full(G_OBJECT(dialog), "cb-form", sheet, [](gpointer data) { delete static_cast<GtkSheet *>(data); });
    sheet->build(content);
    releaseOnCancel(call, dialog);
}

void mount(Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    GtkWidget *page = GTK_WIDGET(window->webView());
    GtkWidget *box = page ? gtk_widget_get_parent(page) : nullptr;
    if (!GTK_IS_BOX(box)) return call.reject("native-ui: missing GTK host");
    if (g_object_get_data(G_OBJECT(box), "cb-ui-bar")) return call.reject("native-ui: controls already mounted");
    // Keep short tab sets and narrow windows in the top bar. A rail uses
    // the leading page margin, leaving the menu and preview siblings alone.
    auto *overlay = gtk_widget_get_parent(box);
    bool side = GTK_IS_OVERLAY(overlay) && gtk_widget_get_allocated_width(page) >= 720 &&
        call.options()["tabs"].asArray().size() >= 3;
    GtkWidget *bar = makeBar(call, call.options(), side);
    if (side) {
        gtk_widget_show_all(bar);
        GtkRequisition request;
        gtk_widget_get_preferred_size(bar, nullptr, &request);
        int margin = gtk_widget_get_margin_start(page);
        gtk_widget_set_margin_start(page, margin + std::max(176, request.width));
        g_object_set_data(G_OBJECT(bar), "cb-original-margin", GINT_TO_POINTER(margin));
        gtk_widget_set_halign(bar, GTK_ALIGN_START);
        gtk_widget_set_size_request(bar, 176, -1);
        gtk_overlay_add_overlay(GTK_OVERLAY(overlay), bar);
        g_signal_connect_object(bar, "destroy", G_CALLBACK(+[](GtkWidget *widget, gpointer web) {
            gtk_widget_set_margin_start(GTK_WIDGET(web),
                GPOINTER_TO_INT(g_object_get_data(G_OBJECT(widget), "cb-original-margin")));
        }), page, GConnectFlags(0));
    } else gtk_container_add(GTK_CONTAINER(box), bar);
    g_object_set_data(G_OBJECT(box), "cb-ui-bar", bar);
    g_signal_connect_object(bar, "destroy", G_CALLBACK(+[](GtkWidget *widget, gpointer parent) {
        if (g_object_get_data(G_OBJECT(parent), "cb-ui-bar") == widget)
            g_object_set_data(G_OBJECT(parent), "cb-ui-bar", nullptr);
    }), box, GConnectFlags(0));
    gtk_widget_show_all(bar);
    releaseOnCancel(call, bar);
    call.send(nullptr);
}
}  // namespace

void crossbind_extension_native_ui(crossbind::Registry &registry) {
    nativeui::install(registry, [](const std::string &method, Call call) {
        if (method == "list" || method == "actions" || method == "sheet")
            return crossbind::onMainThread([call] { choose(call); });
        if (nativeui::isSheetUpdate(method, call.options()))
            return crossbind::onMainThread([call] { updateSheet(call); });
        if (method == "mount" || method == "update" || method == "resize" || method == "dismiss")
            return crossbind::onMainThread([method, call] { pageCommand(method, call); });
        if (method != "controls") return call.reject("native-ui: unsupported GTK control");
        crossbind::onMainThread([call] { mount(call); });
    });
}
