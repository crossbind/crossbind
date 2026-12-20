#include "crossbind/extension.h"
#include <gtk/gtk.h>
#include <algorithm>
#include <map>

namespace {
using Controls = std::map<std::string, GtkWidget *>;

void collect(GtkWidget *widget, Controls &found) {
    if (!gtk_widget_get_mapped(widget)) return;
    // A GtkButton owns a GtkLabel with the same title. Keep the control for activation.
    if (GTK_IS_LABEL(widget)) found.emplace(gtk_label_get_text(GTK_LABEL(widget)), widget);
    if (GTK_IS_BUTTON(widget)) {
        const char *label = gtk_button_get_label(GTK_BUTTON(widget));
        if (label) found[label] = widget;
    }
    char *name = nullptr;
    g_object_get(gtk_widget_get_accessible(widget), "accessible-name", &name, nullptr);
    if (name && *name) {
        if (GTK_IS_LABEL(widget)) found.emplace(name, widget);
        else found[name] = widget;
    }
    g_free(name);
    if (GTK_IS_CONTAINER(widget)) gtk_container_foreach(GTK_CONTAINER(widget), +[](GtkWidget *child, gpointer data) {
        collect(child, *static_cast<Controls *>(data));
    }, &found);
}

// The benchmark owns one test window. Count UI loop stalls independently
// from the WebKit frame timestamps and inspect the rendered text column.
void inspectList(GtkWidget *widget, const std::string &action, crossbind::Call call) {
    static guint timer = 0;
    static gint64 previous, gap;
    static int ticks;
    if (action == "listStart") {
        if (timer) g_source_remove(timer);
        previous = g_get_monotonic_time();
        ticks = gap = 0;
        timer = g_timeout_add(8, +[](gpointer) -> gboolean {
            const auto now = g_get_monotonic_time();
            gap = std::max(gap, now - previous);
            previous = now;
            ++ticks;
            return G_SOURCE_CONTINUE;
        }, nullptr);
        return call.resolve();
    }
    if (action == "listStop") {
        if (timer) g_source_remove(timer);
        timer = 0;
        return call.resolve(crossbind::Value::Object{{"ticks", ticks},
            {"maxGap", std::max(gap, g_get_monotonic_time() - previous) / 1000.0}});
    }
    if (!GTK_IS_TREE_VIEW(widget)) return call.reject("Missing GTK list");
    auto *view = GTK_TREE_VIEW(widget);
    GtkTreePath *first = nullptr, *last = nullptr;
    if (!gtk_tree_view_get_visible_range(view, &first, &last)) return call.reject("Empty GTK viewport");
    const int start = gtk_tree_path_get_indices(first)[0], end = gtk_tree_path_get_indices(last)[0];
    gtk_tree_path_free(first);
    gtk_tree_path_free(last);
    if (end - start < 7) return call.reject("Expected eight visible GTK rows");
    auto *model = gtk_tree_view_get_model(view);
    auto *column = gtk_tree_view_get_column(view, 0);
    GList *cells = gtk_cell_layout_get_cells(GTK_CELL_LAYOUT(column));
    GtkCellRenderer *label = nullptr;
    for (auto *cell = cells; cell; cell = cell->next)
        if (GTK_IS_CELL_RENDERER_TEXT(cell->data)) label = GTK_CELL_RENDERER(cell->data);
    g_list_free(cells);
    if (!label) return call.reject("Missing GTK text cell");
    const auto began = g_get_monotonic_time();
    crossbind::Value::Array labels;
    for (int j = 0; j < 8; ++j) {
        GtkTreeIter iter;
        if (!gtk_tree_model_iter_nth_child(model, &iter, nullptr, start + j))
            return call.reject("Missing GTK row");
        gtk_tree_view_column_cell_set_cell_data(column, model, &iter, FALSE, FALSE);
        char *text = nullptr;
        g_object_get(label, "text", &text, nullptr);
        labels.emplace_back(text ? text : "");
        g_free(text);
    }
    // Time to observe bound cell values, not compositor presentation.
    return call.resolve(crossbind::Value::Object{{"labels", std::move(labels)},
        {"draw", (g_get_monotonic_time() - began) / 1000.0}});
}

void inlineViews(GtkWidget *web, Controls &found, const std::string &action, crossbind::Call call) {
    auto *field = found["Bench input"] ? found["Bench input"] : found["Record name"];
    auto *table = found["Bench rows"] ? found["Bench rows"] : found["Directory entries"];
    if (action == "listStart" || action == "listStop" || action == "listDraw")
        return inspectList(table, action, call);
    if (action == "resize") {
        auto *window = GTK_WINDOW(gtk_widget_get_toplevel(web));
        int width, height;
        gtk_window_get_size(window, &width, &height);
        gtk_window_resize(window, width + 48, height);
    }
    std::string row;
    int rows = 0, visibleLast = -1, selected = -1, tile = -1;
    double extent = 0;
    if (GTK_IS_TREE_VIEW(table)) {
        auto *model = gtk_tree_view_get_model(GTK_TREE_VIEW(table));
        rows = gtk_tree_model_iter_n_children(model, nullptr);
        GtkTreeIter iter;
        if (gtk_tree_model_iter_nth_child(model, &iter, nullptr, 1)) {
            char *text;
            gtk_tree_model_get(model, &iter, 0, &text, -1);
            row = text;
            g_free(text);
            if (rows == 2) {
                auto *column = gtk_tree_view_get_column(GTK_TREE_VIEW(table), 0);
                gtk_tree_view_column_cell_set_cell_data(column, model, &iter, FALSE, FALSE);
                GList *cells = gtk_cell_layout_get_cells(GTK_CELL_LAYOUT(column));
                for (auto *cell = cells; cell; cell = cell->next) if (GTK_IS_CELL_RENDERER_PIXBUF(cell->data)) {
                    GdkPixbuf *pixels = nullptr;
                    g_object_get(cell->data, "pixbuf", &pixels, nullptr);
                    if (pixels) {
                        auto *bytes = gdk_pixbuf_get_pixels(pixels);
                        if (gdk_pixbuf_get_width(pixels) == 24 && gdk_pixbuf_get_has_alpha(pixels) &&
                            !bytes[3] && bytes[4 * 6 + 3] == 255) tile = int(bytes[4 * 6]) - 12;
                        g_object_unref(pixels);
                    }
                }
                g_list_free(cells);
            }
            if (action == "select") gtk_tree_selection_select_iter(gtk_tree_view_get_selection(GTK_TREE_VIEW(table)), &iter);
        }
        if (gtk_tree_selection_get_selected(gtk_tree_view_get_selection(GTK_TREE_VIEW(table)), nullptr, &iter)) {
            GtkTreePath *path = gtk_tree_model_get_path(model, &iter);
            selected = gtk_tree_path_get_indices(path)[0];
            gtk_tree_path_free(path);
        }
        GtkTreePath *last = nullptr;
        if (gtk_tree_view_get_visible_range(GTK_TREE_VIEW(table), nullptr, &last)) {
            visibleLast = gtk_tree_path_get_indices(last)[0];
            gtk_tree_path_free(last);
        }
        extent = gtk_adjustment_get_upper(gtk_scrollable_get_vadjustment(GTK_SCROLLABLE(table)));
        if (action == "rowMenu") {
            auto *path = gtk_tree_path_new_from_indices(1, -1);
            GdkRectangle rect;
            gtk_tree_view_get_background_area(GTK_TREE_VIEW(table), path, nullptr, &rect);
            gtk_tree_path_free(path);
            auto *event = gdk_event_new(GDK_BUTTON_PRESS);
            auto *bin = gtk_tree_view_get_bin_window(GTK_TREE_VIEW(table));
            event->button.window = GDK_WINDOW(g_object_ref(bin));
            event->button.button = GDK_BUTTON_SECONDARY;
            event->button.x = 10;
            event->button.y = rect.y + rect.height / 2;
            auto *seat = gdk_display_get_default_seat(gtk_widget_get_display(table));
            gdk_event_set_device(event, gdk_seat_get_pointer(seat));
            auto handled = gtk_widget_event(table, event);
            gdk_event_free(event);
            auto *menu = GTK_WIDGET(g_object_get_data(G_OBJECT(table), "cb-actions"));
            if (!handled || !menu || !gtk_widget_get_visible(menu)) return call.reject("GTK list popup failed");
        }
        if (action == "rowAction") {
            auto *menu = GTK_WIDGET(g_object_get_data(G_OBJECT(table), "cb-actions"));
            if (!menu) return call.reject("Missing GTK row menu");
            auto *children = gtk_container_get_children(GTK_CONTAINER(menu));
            if (children) gtk_menu_item_activate(GTK_MENU_ITEM(children->data));
            g_list_free(children);
            gtk_menu_popdown(GTK_MENU(menu));
        }
        if (action == "end" || action == "start") {
            auto *adjustment = gtk_scrollable_get_vadjustment(GTK_SCROLLABLE(table));
            gtk_adjustment_set_value(adjustment, action == "end" ? gtk_adjustment_get_upper(adjustment) : 0);
        }
    }
    static GWeakRef childField{}, childTable{};
    if (action == "trackChild") {
        g_weak_ref_set(&childField, field);
        g_weak_ref_set(&childTable, table);
    }
    auto *trackedField = g_weak_ref_get(&childField);
    auto *trackedTable = g_weak_ref_get(&childTable);
    int x = 0, y = 0, visibleHeight = 0;
    if (field) {
        if (action == "type") gtk_entry_set_text(GTK_ENTRY(field), "Edited name");
        gtk_widget_translate_coordinates(field, web, 0, 0, &x, &y);
        auto *viewport = gtk_widget_get_parent(field);
        int left = 0, top = 0;
        gtk_widget_translate_coordinates(viewport, web, 0, 0, &left, &top);
        GdkRectangle clip{left, top, gtk_widget_get_allocated_width(viewport), gtk_widget_get_allocated_height(viewport)};
        GdkRectangle page{0, 0, gtk_widget_get_allocated_width(web), gtk_widget_get_allocated_height(web)};
        GdkRectangle visible{};
        if (gdk_rectangle_intersect(&clip, &page, &visible)) visibleHeight = visible.height;
    }
    call.resolve(crossbind::Value::Object{
        {"tile", tile}, {"selected", selected}, {"visibleLast", visibleLast}, {"extent", extent},
        {"childField", bool(trackedField)}, {"childTable", bool(trackedTable)}, {"visibleHeight", visibleHeight},
        {"fields", field ? 1 : 0}, {"tables", table ? 1 : 0}, {"rows", rows}, {"row", row},
        {"value", field ? gtk_entry_get_text(GTK_ENTRY(field)) : ""}, {"focus", field && gtk_widget_is_focus(field)},
        {"mapped", field && gtk_widget_get_mapped(field)}, {"scale", gtk_widget_get_scale_factor(web)},
        {"x", x}, {"y", y}, {"width", field ? gtk_widget_get_allocated_width(field) : 0},
        {"height", field ? gtk_widget_get_allocated_height(field) : 0},
    });
    if (trackedField) g_object_unref(trackedField);
    if (trackedTable) g_object_unref(trackedTable);
}

void inspectTree(Controls &found, const std::string &action, crossbind::Call call) {
    static GWeakRef input{};
    auto *field = found["Tree input"], *button = found["Tree add"], *heading = found["Tree heading"];
    auto *search = found["Tree search"];
    int image = -1;
    auto *tile = found["Tree image"];
    if (tile && GTK_IS_IMAGE(tile) && gtk_widget_get_allocated_width(tile) == 48
        && gtk_widget_get_allocated_height(tile) == 48) {
        auto *surface = cairo_image_surface_create(CAIRO_FORMAT_ARGB32, 48, 48);
        auto *cr = cairo_create(surface);
        gtk_widget_draw(tile, cr);
        cairo_destroy(cr);
        cairo_surface_flush(surface);
        auto *pixels = reinterpret_cast<const guint32 *>(cairo_image_surface_get_data(surface));
        if (!pixels[0] && (pixels[6] >> 24) == 255) image = int((pixels[6] >> 16) & 255) - 6;
        cairo_surface_destroy(surface);
    }
    if (action == "treeType" && field) {
        g_weak_ref_set(&input, field);
        gtk_widget_grab_focus(field);
        gtk_entry_set_text(GTK_ENTRY(field), "Edit 🧩");
        gtk_editable_set_position(GTK_EDITABLE(field), 2);
    }
    if (action == "treePress" && button && gtk_widget_is_sensitive(button)) gtk_button_clicked(GTK_BUTTON(button));
    if (action == "treeContext") {
        auto *target = found["Tree context"];
        auto *menu = target ? GTK_WIDGET(g_object_get_data(G_OBJECT(target), "cb-context")) : nullptr;
        if (!menu) return call.reject("Missing context menu");
        GList *entries = gtk_container_get_children(GTK_CONTAINER(menu));
        if (entries) gtk_menu_item_activate(GTK_MENU_ITEM(entries->data));
        g_list_free(entries);
    }
    char *help = nullptr;
    if (field) g_object_get(gtk_widget_get_accessible(field), "accessible-description", &help, nullptr);
    auto *tracked = g_weak_ref_get(&input);
    GtkAllocation a{}, b{};
    if (field) gtk_widget_get_allocation(field, &a);
    if (button) gtk_widget_get_allocation(button, &b);
    auto *scroll = search ? gtk_widget_get_ancestor(search, GTK_TYPE_SCROLLED_WINDOW) : nullptr;
    auto *offset = scroll ? gtk_scrolled_window_get_vadjustment(GTK_SCROLLED_WINDOW(scroll)) : nullptr;
    int count = 0;
    for (const auto &[name, widget] : found) if (widget && name.rfind("Tree ", 0) == 0) ++count;
    call.resolve(crossbind::Value::Object{
        {"image", image}, {"count", count}, {"same", tracked && tracked == field}, {"alive", bool(tracked)},
        {"focus", field && gtk_widget_is_focus(field)}, {"selection", field ? gtk_editable_get_position(GTK_EDITABLE(field)) : -1},
        {"input", field ? gtk_entry_get_text(GTK_ENTRY(field)) : ""}, {"text", heading ? gtk_label_get_text(GTK_LABEL(heading)) : ""},
        {"enabled", button && gtk_widget_is_sensitive(button)}, {"hint", help ? help : ""}, {"width", a.width},
        {"before", a.x < b.x}, {"scrolling", offset && gtk_adjustment_get_upper(offset) > gtk_adjustment_get_page_size(offset)},
    });
    g_free(help);
    if (tracked) g_object_unref(tracked);
}

void inspectSheet(GtkWidget *dialog, const std::string &action, crossbind::Call call);

void inspectDesktop(crossbind::Call call) {
    auto host = crossbind::windowOf(call.page().windowId());
    if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
    auto *web = GTK_WIDGET(host->webView());
    auto *overlay = gtk_widget_get_ancestor(web, GTK_TYPE_OVERLAY);
    if (!overlay) return call.reject("Missing GTK overlay");
    Controls found;
    auto *children = gtk_container_get_children(GTK_CONTAINER(overlay));
    for (auto *item = children; item; item = item->next)
        if (item->data != gtk_widget_get_parent(web)) collect(GTK_WIDGET(item->data), found);
    g_list_free(children);
    const auto action = call.options()["action"].asString("");
    if (action.rfind("sheet:", 0) == 0)
        return inspectSheet(GTK_WIDGET(g_object_get_data(G_OBJECT(host->native()), "cb-ui-choices")), action, call);
    auto click = [&](const char *name) {
        auto *widget = found[name];
        if (GTK_IS_BUTTON(widget) && gtk_widget_is_sensitive(widget)) gtk_button_clicked(GTK_BUTTON(widget));
    };
    using crossbind::Value;
    if (action.rfind("tree", 0) == 0) return inspectTree(found, action, call);
    if (action.rfind("adapter", 0) == 0) {
        static GWeakRef button{}, item{};
        auto *reverse = found["Reverse"], *first = found["First"], *last = found["Last"];
        if (action == "adapterTrack") {
            g_weak_ref_set(&button, reverse);
            g_weak_ref_set(&item, first);
        }
        if (action == "adapterPress") {
            if (!GTK_IS_BUTTON(reverse) || !gtk_widget_is_sensitive(reverse))
                return call.reject("Reverse button missing or disabled");
            click("Reverse");
        }
        auto *tracked = g_weak_ref_get(&button), *label = g_weak_ref_get(&item);
        GtkAllocation a{}, b{};
        int firstY = -1;
        if (first) {
            gtk_widget_get_allocation(first, &a);
            gtk_container_child_get(GTK_CONTAINER(gtk_widget_get_parent(first)), first, "y", &firstY, nullptr);
        }
        if (last) gtk_widget_get_allocation(last, &b);
        call.resolve(Value::Object{{"buttons", reverse ? 1 : 0}, {"initial", bool(found["Initial"])},
            {"updated", bool(found["Updated"])}, {"same", reverse && reverse == tracked && first && first == label},
            {"ordered", first && last && a.y < b.y}, {"reversed", first && last && a.y > b.y},
            {"layoutY", firstY}, {"firstY", a.y}, {"lastY", b.y}, {"alive", bool(tracked || label)}});
        if (tracked) g_object_unref(tracked);
        if (label) g_object_unref(label);
        return;
    }
    if (action.rfind("tasks:", 0) != 0) return inlineViews(web, found, action, call);
    auto *table = found["Task list"];
    auto *field = found["Task title"];
    if (action == "tasks:new") click("+ New task");
    if (action == "tasks:save") click("Save task");
    if (action == "tasks:delete") click("Delete task");
    if (action == "tasks:confirm") click("Confirm deletion");
    if (action == "tasks:done") click("Done");
    if (action == "tasks:all") click("All");
    if (action == "tasks:sort" && GTK_IS_COMBO_BOX(found["Sort"]))
        gtk_combo_box_set_active_id(GTK_COMBO_BOX(found["Sort"]), "Priority");
    if (action == "tasks:write" || action == "tasks:rename" || action == "tasks:find") {
        auto *target = action == "tasks:find" ? found["Find tasks"] : field;
        if (!GTK_IS_ENTRY(target)) return call.reject("Missing GTK input");
        gtk_widget_grab_focus(target);
        gtk_entry_set_text(GTK_ENTRY(target), action == "tasks:write" ? "Desktop plan" : "Plan 🧩");
    }
    std::string first;
    int rows = 0;
    if (GTK_IS_TREE_VIEW(table)) {
        auto *model = gtk_tree_view_get_model(GTK_TREE_VIEW(table));
        rows = gtk_tree_model_iter_n_children(model, nullptr);
        GtkTreeIter iter;
        if (gtk_tree_model_get_iter_first(model, &iter)) {
            char *text;
            gtk_tree_model_get(model, &iter, 0, &text, -1);
            first = text;
            g_free(text);
            if (action == "tasks:open") gtk_tree_selection_select_iter(gtk_tree_view_get_selection(GTK_TREE_VIEW(table)), &iter);
        }
    }
    auto *save = found["Save task"];
    call.resolve(Value::Object{{"board", bool(table)}, {"rows", rows}, {"first", first},
        {"all", GTK_IS_TOGGLE_BUTTON(found["All"]) && gtk_toggle_button_get_active(GTK_TOGGLE_BUTTON(found["All"]))},
        {"done", GTK_IS_TOGGLE_BUTTON(found["Done"]) && gtk_toggle_button_get_active(GTK_TOGGLE_BUTTON(found["Done"]))},
        {"editor", bool(field)}, {"title", GTK_IS_ENTRY(field) ? gtk_entry_get_text(GTK_ENTRY(field)) : ""},
        {"valid", save && gtk_widget_is_sensitive(save)}, {"confirm", bool(found["Confirm deletion"])},
        {"sorted", bool(found["Sort by priority"])}, {"height", table ? gtk_widget_get_allocated_height(table) : 0},
        {"fieldWidth", field ? gtk_widget_get_allocated_width(field) : 0}});
}
}  // namespace


static GtkWidget *findWidget(GtkWidget *root, GType type) {
    if (G_TYPE_CHECK_INSTANCE_TYPE(root, type)) return root;
    if (!GTK_IS_CONTAINER(root)) return nullptr;
    auto *children = gtk_container_get_children(GTK_CONTAINER(root));
    GtkWidget *match = nullptr;
    for (auto *node = children; node && !match; node = node->next) match = findWidget(GTK_WIDGET(node->data), type);
    g_list_free(children);
    return match;
}

namespace {
void inspectSheet(GtkWidget *dialog, const std::string &action, crossbind::Call call) {
    using crossbind::Value;
    static GWeakRef tracked{};
    if (!dialog) {
        auto alive = g_weak_ref_get(&tracked);
        if (alive) g_object_unref(alive);
        return call.resolve(Value::Object{{"open", false}, {"alive", bool(alive)}});
    }
    g_weak_ref_set(&tracked, dialog);
    Controls controls;
    collect(dialog, controls);
    auto *tree = GTK_TREE_VIEW(findWidget(dialog, GTK_TYPE_TREE_VIEW));
    auto *name = controls["Folder name"], *alias = controls["Alias"], *save = controls["Save"];
    bool edit = action == "sheet:edit" || action == "sheet:taken" || action == "sheet:filter";
    if (edit) {
        auto *input = action == "sheet:filter" ? findWidget(dialog, GTK_TYPE_SEARCH_ENTRY) : name;
        if (!GTK_IS_ENTRY(input)) return call.reject("Missing sheet input");
        gtk_entry_set_text(GTK_ENTRY(input), action == "sheet:filter" ? "10000" : action == "sheet:taken" ? "Taken" : "Folder 🧩");
    }
    auto *model = tree ? gtk_tree_view_get_model(tree) : nullptr;
    Value result = Value::Object{
        {"open", true}, {"alive", true}, {"visible", bool(gtk_widget_get_mapped(dialog))},
        {"rows", model ? gtk_tree_model_iter_n_children(model, nullptr) : 0}, {"edited", edit},
        {"input", bool(name)}, {"enabled", save && gtk_widget_is_sensitive(save)}, {"aliasHidden", !alias},
        {"alias", alias ? gtk_entry_get_text(GTK_ENTRY(alias)) : ""}, {"message", controls["Already taken"] ? "Already taken" : ""},
    };
    if (action == "sheet:choose") {
        GtkTreeIter iter;
        if (!model || !gtk_tree_model_get_iter_first(model, &iter)) return call.reject("Missing sheet choice");
        gtk_tree_selection_select_iter(gtk_tree_view_get_selection(tree), &iter);
        gtk_dialog_response(GTK_DIALOG(dialog), GTK_RESPONSE_ACCEPT);
    } else if (action == "sheet:cancel") gtk_dialog_response(GTK_DIALOG(dialog), GTK_RESPONSE_CANCEL);
    else if (action == "sheet:toggle" || action == "sheet:save") {
        auto *target = action == "sheet:toggle" ? controls["Shared"] : save;
        if (!GTK_IS_BUTTON(target) || !gtk_widget_is_sensitive(target)) return call.reject("Missing sheet button");
        gtk_button_clicked(GTK_BUTTON(target));
    }
    call.resolve(result);
}
}  // namespace

void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.desktop", [](crossbind::Call call) {
        crossbind::onMainThread([call] { inspectDesktop(call); });
    });
    registry.function("a11yprobe.choices", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto host = crossbind::windowOf(call.page().windowId());
            if (!host || host->page().id() != call.page().id()) return call.reject("Page closed");
            auto *dialog = GTK_WIDGET(g_object_get_data(G_OBJECT(host->native()), "cb-ui-choices"));
            if (!dialog) return call.resolve("absent");
            if (!call.options()["select"].asBool(false)) return call.resolve("open");
            auto *search = GTK_ENTRY(findWidget(dialog, GTK_TYPE_SEARCH_ENTRY));
            auto *tree = GTK_TREE_VIEW(findWidget(dialog, GTK_TYPE_TREE_VIEW));
            if (!search || !tree) return call.reject("Missing search or list");
            auto *model = gtk_tree_view_get_model(tree);
            if (gtk_tree_model_iter_n_children(model, nullptr) != 10000) return call.reject("Missing records");
            gtk_entry_set_text(search, "10000");
            GtkTreeIter iter;
            if (gtk_tree_model_iter_n_children(model, nullptr) != 1 || !gtk_tree_model_get_iter_first(model, &iter))
                return call.reject("Search did not narrow the list");
            gtk_tree_selection_select_iter(gtk_tree_view_get_selection(tree), &iter);
            gtk_dialog_response(GTK_DIALOG(dialog), GTK_RESPONSE_ACCEPT);
            call.resolve("accepted");
        });
    });
    registry.function("a11yprobe.toolbar", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto window = crossbind::windowOf(call.page().windowId());
            if (!window || window->page().id() != call.page().id()) return call.reject("Page closed");
            GtkWidget *web = GTK_WIDGET(window->webView());
            GtkWidget *box = gtk_widget_get_parent(web);
            auto *bar = GTK_WIDGET(g_object_get_data(G_OBJECT(box), "cb-ui-bar"));
            if (!bar) return call.resolve("absent");
            if (call.options()["click"].asBool(false)) {
                GList *children = gtk_container_get_children(GTK_CONTAINER(bar));
                for (GList *it = children; it; it = it->next) {
                    if (!GTK_IS_BUTTON(it->data)) continue;
                    auto *button = GTK_BUTTON(it->data);
                    const std::string title = gtk_button_get_label(button);
                    if (title == "Saved" || title == "Edit") gtk_button_clicked(button);
                }
                g_list_free(children);
            }
            GtkAllocation bounds{}, page{};
            gtk_widget_get_allocation(bar, &bounds);
            gtk_widget_get_allocation(web, &page);
            if (gtk_orientable_get_orientation(GTK_ORIENTABLE(bar)) == GTK_ORIENTATION_VERTICAL) {
                int x = 0, y = 0;
                gtk_widget_translate_coordinates(web, bar, 0, 0, &x, &y);
                bool adjacent = x >= bounds.width || x + page.width <= 0;
                return call.resolve(gtk_widget_get_mapped(bar) && bounds.width > 1 && adjacent ? "side" : "pending");
            }
            bool valid = gtk_widget_get_mapped(bar) && bounds.height > 1 && page.y >= bounds.y + bounds.height;
            call.resolve(valid ? "mapped" : "pending");
        });
    });
}
