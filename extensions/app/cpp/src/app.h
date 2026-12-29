#pragma once

// What an app does around its webview, whatever makes its window: the module starts from the app's files, and the
// webview gets the page's token, the module's channel, the page's console and the navigation lock.
#include "host_core.h"

namespace crossbind::app {

// The page a debug app opens instead of its own: the dev server's, which CROSSBIND_APP_URL names. Null in a release app.
const char *devUrl();
// Runs the app's extensions' entries, hands a desktop app's launch to the extension that takes its launches, then
// starts the module from the app's files; ends the app where the launch ends, or with the reason where one of them
// fails.
Core &start(const char *devUrl, const Launch *launch = nullptr);
// Ends the app without running destructors: bindings keep JSI values in globals, which must not be destroyed after the
// runtime they belong to.
[[noreturn]] void quit(Core &core, int status);
// Quits the app as quitApp() does, and opens it anew once it has, as app.relaunch() asks. A phone throws as quitApp()
// does, and a desktop development session as well: its dev server opened the app, and would lose it.
void relaunchApp();
// Ends the app for this reason, which its output gets, and its user as well when nobody reads that output.
[[noreturn]] void fail(Core &core, const char *devUrl, const std::string &reason);
// Readies the webview of the window of this id for the page, and returns the URL it opens first, of this path of the
// app's pages. An Android app's activity does this in Java.
std::string attach(Core &core, void *webView, const char *devUrl, uint64_t window, const std::string &path);
// The scheme, host and port of a URL: the origin a webview names a page by.
std::string originOf(const std::string &url);
// A link of the app's schemes the system opened it with, or on iOS and Android one of app.links, on any thread: the
// extension that owns its scheme or link gets it, for one of the app's own the host's links, which holds it for the page
// as the event open-url.
void openedUrl(const std::string &url);
// The arguments that are links of the app's schemes, as Windows and Linux hand an app its link.
void openUrlsIn(const std::vector<std::string> &args);
// Files the system opened the app with, by their absolute paths, on any thread, maybe with the MIME type it gave each:
// the extension whose types alone list a file's MIME type gets it, else the one that owns its name's extension, and the
// host's files the rest, which holds them for the page as the event open-files.
void openedFiles(const std::vector<std::string> &paths, const std::vector<std::string> &mimeTypes = {});
// A user activity the system continued an iOS or macOS app with, on the main thread: the extension whose
// app.activityTypes lists its type gets it, for one of the app's own the host's activities, which holds it for the page
// as the event user-activity. Whether one took it.
bool continuedActivity(const UserActivity &activity);
// A tap of one of the quick actions of an iOS or Android app's icon, by its type, on any thread: the extension whose
// app.shortcutItems lists it gets it, for one of the app's own the host's shortcuts, which holds it for the page as the
// event shortcut-item. Whether one took it.
bool shortcutItemTapped(const std::string &type);
// What a desktop launch opens: the links among its arguments, and in an app that opens files the files they name.
void openLaunch(const Launch &launch);
// A desktop app's launch, on Windows from its command line as given, whatever the code page.
Launch launchOf(int argc, char **argv);
// A desktop app's module has started, and the first launch's links have gone out: the later launches handed over
// meanwhile reach the app now.
void startTakingLaunches();

}  // namespace crossbind::app
