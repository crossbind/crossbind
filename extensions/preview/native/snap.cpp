// A snap reaches no camera and no microphone until its user connects each. WebKitGTK then refuses a page's
// getUserMedia() as on a computer without one and asks the app nothing, so a script tells of the refusal, and the
// extension says over a project's page how its user connects what is off.
#include "preview.h"

#include <gtk/gtk.h>
#include <webkit2/webkit2.h>

#include <algorithm>
#include <filesystem>
#include <set>
#include <thread>

namespace preview {
namespace {

constexpr char CHANNEL[] = "crossbind_refused";
constexpr char SCRIPT[] = R"JS((() => {
    const channel = window.webkit?.messageHandlers?.crossbind_refused;
    const devices = window.MediaDevices?.prototype;
    const ask = devices?.getUserMedia;
    if (!channel || !ask) return;
    devices.getUserMedia = async function getUserMedia(constraints) {
        try {
            return await ask.call(this, constraints);
        } catch (error) {
            if (error?.name !== 'NotAllowedError') channel.postMessage(`${constraints?.video ? 'camera' : ''} ${constraints?.audio ? 'microphone' : ''}`);
            throw error;
        }
    };
})();)JS";

// Each kind's plug of the snap's.
const std::vector<std::pair<std::string, std::string>> PLUGS{{"camera", "camera"}, {"microphone", "audio-record"}};

// The page told last and the kinds it was told of: a request with none new says nothing more. On the main thread.
uint64_t toldPage = 0;
std::set<std::string> toldKinds;

// The snap the app's own program lies in, as /snap/<name>/<revision>/…, or none. The environment names another where a
// program of that snap's, as an editor's terminal, started the app.
std::string snapName() {
    std::error_code failure;
    const std::string program = std::filesystem::read_symlink("/proc/self/exe", failure).string();
    const std::string root = "/snap/";
    if (failure || program.rfind(root, 0) != 0) return "";
    return program.substr(root.size(), program.find('/', root.size()) - root.size());
}

// Whether snapd says the plug is not connected: false too where it cannot say.
bool isOff(const std::string &plug) {
    std::string program = "snapctl", check = "is-connected", name = plug;
    char *arguments[] = {program.data(), check.data(), name.data(), nullptr};
    int status = 0;
    const auto flags = static_cast<GSpawnFlags>(G_SPAWN_SEARCH_PATH | G_SPAWN_STDOUT_TO_DEV_NULL | G_SPAWN_STDERR_TO_DEV_NULL);
    return g_spawn_sync(nullptr, arguments, nullptr, flags, nullptr, nullptr, nullptr, nullptr, &status, nullptr) && WIFEXITED(status) && WEXITSTATUS(status) == 1;
}

// A dialog of the window with one button, its text selectable, so that the command can be copied.
void show(const crossbind::Window &window, const std::string &message, const std::string &detail) {
    GtkWidget *dialog = gtk_message_dialog_new(static_cast<GtkWindow *>(window.native()), static_cast<GtkDialogFlags>(GTK_DIALOG_MODAL | GTK_DIALOG_DESTROY_WITH_PARENT),
        GTK_MESSAGE_INFO, GTK_BUTTONS_NONE, "%s", message.c_str());
    gtk_message_dialog_format_secondary_text(GTK_MESSAGE_DIALOG(dialog), "%s", detail.c_str());
    gtk_window_set_title(GTK_WINDOW(dialog), crossbind::appName().c_str());
    GList *labels = gtk_container_get_children(GTK_CONTAINER(gtk_message_dialog_get_message_area(GTK_MESSAGE_DIALOG(dialog))));
    for (GList *each = labels; each; each = each->next) gtk_label_set_selectable(GTK_LABEL(each->data), TRUE);
    g_list_free(labels);
    GtkWidget *ok = gtk_dialog_add_button(GTK_DIALOG(dialog), said("OK").c_str(), GTK_RESPONSE_OK);
    gtk_button_set_use_underline(GTK_BUTTON(ok), FALSE);
    g_signal_connect(dialog, "response", G_CALLBACK(gtk_widget_destroy), nullptr);
    gtk_widget_show_all(dialog);
    gtk_widget_grab_focus(ok);
}

void tell(uint64_t window, uint64_t page, const std::vector<std::string> &kinds) {
    std::vector<std::string> things;
    std::string command;
    for (const auto &[kind, plug] : PLUGS) {
        if (std::find(kinds.begin(), kinds.end(), kind) == kinds.end() || !isOff(plug)) continue;
        things.push_back(kind == "camera" ? said("the camera") : said("the microphone"));
        command += (command.empty() ? "" : " && ") + ("sudo snap connect " + snapName() + ":" + plug);
    }
    if (things.empty()) return;
    crossbind::onMainThread([window, page, things, command] {
        const std::optional<crossbind::Window> open = crossbind::windowOf(window);
        if (!open || open->page().id() != page) return;
        show(*open, said("\xE2\x80\x9C{project}\xE2\x80\x9D cannot use {things} yet.", {{"project", open->page().label()}, {"things", saidList(things)}}),
            said("To turn this on for crossbind Lab, run this in a terminal and open crossbind Lab again:") + "\n\n" + command);
    });
}

void onRefused(WebKitUserContentManager *, WebKitJavascriptResult *result, gpointer id) {
    const uint64_t window = static_cast<uint64_t>(GPOINTER_TO_SIZE(id));
    const std::optional<crossbind::Window> open = crossbind::windowOf(window);
    if (!open || open->page().role() != "project") return;
    char *text = jsc_value_to_string(webkit_javascript_result_get_js_value(result));
    const std::string refused = text ? text : "";
    g_free(text);
    const uint64_t page = open->page().id();
    if (page != toldPage) toldKinds.clear();
    toldPage = page;
    std::vector<std::string> kinds;
    bool isNew = false;
    for (const auto &[kind, plug] : PLUGS) {
        if (refused.find(kind) == std::string::npos) continue;
        kinds.push_back(kind);
        isNew = toldKinds.insert(kind).second || isNew;
    }
    if (isNew) std::thread([window, page, kinds] { tell(window, page, kinds); }).detach();
}

}  // namespace

void addSnapHooks(crossbind::Registry &registry) {
    if (snapName().empty()) return;
    registry.onWindow([](const crossbind::Window &window) {
        WebKitUserContentManager *manager = webkit_web_view_get_user_content_manager(WEBKIT_WEB_VIEW(window.webView()));
        g_signal_connect(manager, (std::string("script-message-received::") + CHANNEL).c_str(), G_CALLBACK(onRefused), GSIZE_TO_POINTER(window.id()));
        webkit_user_content_manager_register_script_message_handler(manager, CHANNEL);
        WebKitUserScript *script = webkit_user_script_new(SCRIPT, WEBKIT_USER_CONTENT_INJECT_TOP_FRAME, WEBKIT_USER_SCRIPT_INJECT_AT_DOCUMENT_START, nullptr, nullptr);
        webkit_user_content_manager_add_script(manager, script);
        webkit_user_script_unref(script);
    });
}

}  // namespace preview
