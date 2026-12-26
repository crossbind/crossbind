#import <Cocoa/Cocoa.h>

#include "crossbind_app.h"
#include "platform.h"

#include <stdexcept>

namespace {

// AppKit's word for a standard item in the app's language: SwiftUI's own menus are the system's one table of them all, and
// AppKit has those it adds itself. English where neither knows it, as in an app of no app({ languages }).
NSString *word(NSString *english) {
    NSBundle *swiftUI = [NSBundle bundleWithPath:@"/System/Library/Frameworks/SwiftUI.framework"];
    NSString *ofKit = [[NSBundle bundleForClass:NSApplication.class] localizedStringForKey:english value:english table:@"MenuCommands"];
    return swiftUI ? [swiftUI localizedStringForKey:english value:ofKit table:@"MainMenu"] : ofKit;
}

NSString *named(NSString *english, NSString *name) { return [word(english) stringByReplacingOccurrencesOfString:@"%@" withString:name]; }

NSMenuItem *item(NSString *title, SEL action, NSString *key, NSEventModifierFlags modifiers = NSEventModifierFlagCommand) {
    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:title action:action keyEquivalent:key];
    item.keyEquivalentModifierMask = modifiers;
    return item;
}

NSMenu *submenu(NSMenu *parent, NSString *title) {
    NSMenu *menu = [[NSMenu alloc] initWithTitle:title];
    NSMenuItem *holder = [[NSMenuItem alloc] initWithTitle:title action:nil keyEquivalent:@""];
    holder.submenu = menu;
    [parent addItem:holder];
    return menu;
}

void addAppMenu(NSMenu *bar) {
    NSString *name = @(CROSSBIND_APP_NAME);
    NSMenu *app = submenu(bar, name);
    [app addItem:item(named(@"About %@", name), @selector(orderFrontStandardAboutPanel:), @"")];
    [app addItem:NSMenuItem.separatorItem];
    NSApp.servicesMenu = submenu(app, word(@"Services"));
    [app addItem:NSMenuItem.separatorItem];
    [app addItem:item(named(@"Hide %@", name), @selector(hide:), @"h")];
    [app addItem:item(word(@"Hide Others"), @selector(hideOtherApplications:), @"h", NSEventModifierFlagCommand | NSEventModifierFlagOption)];
    [app addItem:item(word(@"Show All"), @selector(unhideAllApplications:), @"")];
    [app addItem:NSMenuItem.separatorItem];
    [app addItem:item(named(@"Quit %@", name), @selector(terminate:), @"q")];
}

// A standard item, which its role names and AppKit's responder chain does.
NSMenuItem *roleItem(const std::string &role) {
    if (role == "undo") return item(word(@"Undo"), @selector(undo:), @"z");
    if (role == "redo") return item(word(@"Redo"), @selector(redo:), @"z", NSEventModifierFlagCommand | NSEventModifierFlagShift);
    if (role == "cut") return item(word(@"Cut"), @selector(cut:), @"x");
    if (role == "copy") return item(word(@"Copy"), @selector(copy:), @"c");
    if (role == "paste") return item(word(@"Paste"), @selector(paste:), @"v");
    if (role == "selectAll") return item(word(@"Select All"), @selector(selectAll:), @"a");
    if (role == "minimize") return item(word(@"Minimize"), @selector(performMiniaturize:), @"m");
    if (role == "close") return item(word(@"Close"), @selector(performClose:), @"w");
    throw std::invalid_argument("crossbind: no menu item has the role " + role);
}

void addEditItems(NSMenu *edit) {
    [edit addItem:roleItem("undo")];
    [edit addItem:roleItem("redo")];
    [edit addItem:NSMenuItem.separatorItem];
    [edit addItem:roleItem("cut")];
    [edit addItem:roleItem("copy")];
    [edit addItem:roleItem("paste")];
    [edit addItem:item(word(@"Paste and Match Style"), @selector(pasteAsPlainText:), @"v",
                       NSEventModifierFlagCommand | NSEventModifierFlagOption | NSEventModifierFlagShift)];
    [edit addItem:item(word(@"Delete"), @selector(delete:), @"")];
    [edit addItem:roleItem("selectAll")];
}

// AppKit lists the app's windows below.
void addWindowItems(NSMenu *window) {
    [window addItem:roleItem("minimize")];
    [window addItem:item(word(@"Zoom"), @selector(performZoom:), @"")];
    [window addItem:NSMenuItem.separatorItem];
    [window addItem:roleItem("close")];
    NSApp.windowsMenu = window;
}

}  // namespace

// The menus of a Mac app made from Xcode's template, without its File and Help menus, which the page would fill. The
// host's menu extension puts the page's menus after the app menu.
void installAppMenu() {
    NSMenu *bar = [NSMenu new];
    addAppMenu(bar);
    addEditItems(submenu(bar, word(@"Edit")));
    NSMenu *view = submenu(bar, word(@"View"));
    [view addItem:item(word(@"Enter Full Screen"), @selector(toggleFullScreen:), @"f", NSEventModifierFlagCommand | NSEventModifierFlagControl)];
    // An app's windows stay apart, not as tabs, so AppKit adds no tab items to these menus.
    NSWindow.allowsAutomaticWindowTabbing = NO;
    addWindowItems(submenu(bar, word(@"Window")));
    NSApp.mainMenu = bar;
}
