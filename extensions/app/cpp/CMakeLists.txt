cmake_minimum_required(VERSION 3.28)
# The Android release a TV's host is built for, older than its archives are.
if(CROSSBIND_ANDROID_PLATFORM)
    set(ANDROID_PLATFORM "${CROSSBIND_ANDROID_PLATFORM}" CACHE STRING "" FORCE)
endif()
if(APPLE)
    project(crossbind_app C CXX OBJC OBJCXX)
else()
    project(crossbind_app C CXX)
endif()

# crossbind configures this project for one app host: the window and its webview, Hermes and the embind runtime
# compile here, the project's own code arrives as prebuilt archives in CROSSBIND_LINK_ARGS. An iOS host is a static
# library instead, which the app's Xcode project links with those archives, and an Android host a shared library the
# app's activity loads, beside the JSI its Hermes loads.

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(THIRD_PARTY "${CMAKE_CURRENT_SOURCE_DIR}/../third_party")

# The headers of the platform's webview and UI, which the host and its extensions compile with: WebView2's from
# crossbind's windows image, and WebKitGTK's and GTK's from the Ubuntu 22.04 packages crossbind downloads, searched
# after the C library's, which the image's glibc 2.28 sysroot keeps.
function(crossbind_platform_headers target)
    if(WIN32)
        target_include_directories(${target} SYSTEM PRIVATE "${CROSSBIND_WEBVIEW2_INCLUDE}")
        # mingw-w64's windows.foundation.h defines IReference<boolean> twice in C++, where boolean is BYTE, which every
        # WinRT header includes: without it, WinRT's ABI headers compile, as toasts' and Windows Hello's.
        target_compile_definitions(${target} PRIVATE ____FIReference_1_boolean_INTERFACE_DEFINED__)
    elseif(NOT APPLE AND NOT ANDROID)
        set(GTK_LIB "${CROSSBIND_GTK_SYSROOT}/usr/lib/${CROSSBIND_GTK_MULTIARCH}")
        foreach(dir webkitgtk-4.1 libsoup-3.0 gtk-3.0 at-spi2-atk/2.0 at-spi-2.0 dbus-1.0 gio-unix-2.0 cairo pango-1.0 harfbuzz
                fribidi atk-1.0 pixman-1 uuid freetype2 gdk-pixbuf-2.0 libpng16 libmount blkid glib-2.0)
            target_include_directories(${target} SYSTEM PRIVATE "${CROSSBIND_GTK_SYSROOT}/usr/include/${dir}")
        endforeach()
        target_include_directories(${target} SYSTEM PRIVATE "${GTK_LIB}/glib-2.0/include" "${GTK_LIB}/dbus-1.0/include")
        target_compile_options(${target} PRIVATE "SHELL:-idirafter ${CROSSBIND_GTK_SYSROOT}/usr/include")
    endif()
endfunction()
if(CMAKE_SYSTEM_NAME STREQUAL "iOS")
    set(PLATFORM_SOURCES src/ios/main.mm src/ios/bundle.mm src/ios/relay.mm src/ios/windows.mm src/darwin/activities.mm src/darwin/app_api.mm src/darwin/channels.mm
        src/darwin/dialogs.mm src/darwin/drops.mm src/darwin/fetch.mm src/darwin/navigation.mm src/darwin/notifications.mm src/darwin/values.mm)
elseif(APPLE)
    set(PLATFORM_SOURCES src/darwin/activities.mm src/darwin/app_api.mm src/darwin/bundle.mm src/darwin/channels.mm src/darwin/dialogs.mm
        src/darwin/drops.mm src/darwin/fetch.mm src/darwin/menu.mm src/darwin/navigation.mm src/darwin/notifications.mm src/darwin/values.mm src/darwin/windows.mm)
elseif(ANDROID)
    set(PLATFORM_SOURCES src/android/jni.cpp)
elseif(WIN32)
    enable_language(RC)
    set(PLATFORM_SOURCES src/windows/app.cpp src/windows/app_api.cpp src/windows/channels.cpp src/windows/com.cpp
        src/windows/downloads.cpp src/windows/drops.cpp src/windows/fetch.cpp src/windows/navigation.cpp src/windows/windows.cpp src/windows/app.rc)
    # llvm-windres reads a script as Windows-1252, whatever #pragma code_page it holds, and the app's name is UTF-8. It
    # reports no headers either, so a new name, version, manifest or icon would leave the old resources.
    set(RESOURCE_INPUTS "${CMAKE_BINARY_DIR}/crossbind_app.h;${CMAKE_CURRENT_SOURCE_DIR}/src/windows/app.manifest")
    if(EXISTS "${CMAKE_BINARY_DIR}/icon.ico")
        list(APPEND RESOURCE_INPUTS "${CMAKE_BINARY_DIR}/icon.ico")
    endif()
    set_source_files_properties(src/windows/app.rc PROPERTIES COMPILE_OPTIONS --codepage=65001 OBJECT_DEPENDS "${RESOURCE_INPUTS}")
else()
    set(PLATFORM_SOURCES src/linux/app.cpp src/linux/app_api.cpp src/linux/channels.cpp src/linux/downloads.cpp src/linux/drops.cpp
        src/linux/fetch.cpp src/linux/navigation.cpp src/linux/windows.cpp)
endif()
if(APPLE)
    set(CMAKE_OBJCXX_STANDARD 20)
endif()

set(SOURCES
    src/app.cpp
    src/app_api.cpp
    src/app_windows.cpp
    src/extension.cpp
    src/fetch.cpp
    src/host_core.cpp
    src/jobs.cpp
    src/origins.cpp
    src/page_downloads.cpp
    src/page_navigation.cpp
    src/reopen.cpp
    src/routes.cpp
    ${PLATFORM_SOURCES}
    "${CROSSBIND_JSI_ROOT}/cpp/src/emscripten/bind.cpp"
    ${CROSSBIND_EXTRA_SOURCES}
    # What crossbind writes of the app's extensions: the entry of each, which their own sources define.
    ${CROSSBIND_EXTENSION_REGISTRATION})
if(CMAKE_SYSTEM_NAME STREQUAL "iOS")
    add_library(app STATIC src/attach.cpp "${THIRD_PARTY}/jsi/jsi.cpp" ${SOURCES})
elseif(ANDROID)
    add_library(jsi SHARED "${THIRD_PARTY}/jsi/jsi.cpp")
    target_include_directories(jsi PUBLIC "${THIRD_PARTY}/jsi/include")
    add_library(app SHARED ${SOURCES})
else()
    add_executable(app src/main.cpp src/attach.cpp src/desktop_windows.cpp src/launch.cpp "${THIRD_PARTY}/jsi/jsi.cpp" ${SOURCES})
endif()

set_target_properties(app PROPERTIES OUTPUT_NAME "${CROSSBIND_APP_FILE}")
# Only a debug host opens the page of a dev server.
target_compile_definitions(app PRIVATE "$<$<CONFIG:Debug>:CROSSBIND_APP_DEV>")

target_include_directories(app PRIVATE
    src
    # <crossbind/app.h>, which the app's own code includes as well.
    include
    # crossbind_app.h, the app's name and a desktop app's window, which crossbind writes here.
    "${CMAKE_BINARY_DIR}"
    "${CROSSBIND_HERMES}/include"
    "${CROSSBIND_JSI_ROOT}/cpp/src"
    "${THIRD_PARTY}/webview/core/include")
crossbind_platform_headers(app)
if(APPLE)
    set_source_files_properties(${PLATFORM_SOURCES} PROPERTIES COMPILE_OPTIONS -fobjc-arc)
endif()
if(CMAKE_SYSTEM_NAME STREQUAL "iOS")
    # The archive's dSYM gives App Store Connect the host's files and lines; the app it ships stays stripped.
    target_compile_options(app PRIVATE -g)
endif()

# Each of the app's extensions compiles on its own, with the host's public headers, the platform's, and its own
# folders and macros alone, and goes into the host. Its Objective-C keeps its objects under ARC, as the host's own does.
foreach(extension ${CROSSBIND_EXTENSIONS})
    set(compiled "extension_${extension}")
    add_library(${compiled} OBJECT ${CROSSBIND_EXTENSION_${extension}_SOURCES})
    target_include_directories(${compiled} PRIVATE include ${CROSSBIND_EXTENSION_${extension}_INCLUDES})
    target_compile_definitions(${compiled} PRIVATE ${CROSSBIND_EXTENSION_${extension}_DEFINES} "$<$<CONFIG:Debug>:CROSSBIND_APP_DEV>")
    set_target_properties(${compiled} PROPERTIES POSITION_INDEPENDENT_CODE ON)
    crossbind_platform_headers(${compiled})
    if(APPLE)
        target_compile_options(${compiled} PRIVATE "$<$<COMPILE_LANGUAGE:OBJC,OBJCXX>:-fobjc-arc>")
    endif()
    if(CMAKE_SYSTEM_NAME STREQUAL "iOS")
        target_compile_options(${compiled} PRIVATE -g)
    endif()
    target_sources(app PRIVATE $<TARGET_OBJECTS:${compiled}>)
endforeach()
if(CMAKE_SYSTEM_NAME STREQUAL "iOS")
    return()
endif()

target_link_libraries(app PRIVATE ${CROSSBIND_LINK_ARGS})
# A force-loaded archive reaches the link as a linker flag, which CMake does not track: without this, a rebuilt bridge
# archive would leave the previous host in place.
set_property(TARGET app APPEND PROPERTY LINK_DEPENDS ${CROSSBIND_LINK_DEPENDS})

if(APPLE)
    # Hermes is a framework the app bundle carries next to the executable. Only what main() and the bindings' static
    # initializers reach stays, without the local symbols of a release build.
    target_link_options(app PRIVATE "-F${CROSSBIND_HERMES}/Library/Frameworks/macosx" "LINKER:-rpath,@executable_path/../Frameworks"
        "LINKER:-dead_strip" "$<$<CONFIG:Release>:LINKER:-x>")
    target_link_libraries(app PRIVATE "-framework hermesvm" "-framework WebKit" "-framework Cocoa" "-framework CoreServices" "-framework Security" "-framework UserNotifications")
elseif(ANDROID)
    # Hermes comes with the app from its own package; the C++ runtime the host shares with it is this NDK's, which goes
    # beside the host, stripped.
    target_link_libraries(app PRIVATE jsi "${CROSSBIND_HERMES}/libs/android.${ANDROID_ABI}/libhermesvm.so" log)
    target_link_options(app PRIVATE "LINKER:--gc-sections")
    set(LIBCXX "${CMAKE_SYSROOT}/usr/lib/${CMAKE_LIBRARY_ARCHITECTURE}/libc++_shared.so")
    add_custom_command(TARGET app POST_BUILD COMMAND "${CMAKE_STRIP}" -o "$<TARGET_FILE_DIR:app>/libc++_shared.so" "${LIBCXX}")
    if(CMAKE_BUILD_TYPE STREQUAL "Release")
        # A release ships its libraries stripped, the packages' shared libraries too, and keeps them as linked in
        # symbols/, which crossbind gives Google Play, so that a crash there shows function names.
        set(SYMBOLS "$<TARGET_FILE_DIR:app>/symbols")
        add_custom_command(TARGET app POST_BUILD
            COMMAND "${CMAKE_COMMAND}" -E make_directory "${SYMBOLS}"
            COMMAND "${CMAKE_COMMAND}" -E copy "$<TARGET_FILE:app>" "$<TARGET_FILE:jsi>" "${LIBCXX}" ${CROSSBIND_SHARED_LIBS} "${SYMBOLS}"
            COMMAND "${CMAKE_STRIP}" --strip-unneeded "$<TARGET_FILE:app>"
            COMMAND "${CMAKE_STRIP}" --strip-unneeded "$<TARGET_FILE:jsi>")
        foreach(library ${CROSSBIND_SHARED_LIBS})
            get_filename_component(name "${library}" NAME)
            add_custom_command(TARGET app POST_BUILD COMMAND "${CMAKE_STRIP}" --strip-unneeded -o "$<TARGET_FILE_DIR:app>/${name}" "${library}")
        endforeach()
    endif()
elseif(WIN32)
    # A window app, linked whole: the system's UCRT is all it loads beside WebView2, which webview finds itself, so no
    # loader DLL ships.
    target_link_libraries(app PRIVATE "${CROSSBIND_HERMES}/lib/libhermesvm_a.a"
        ole32 oleaut32 uuid shell32 shlwapi user32 gdi32 advapi32 version dwmapi winmm winhttp)
    set_target_properties(app PROPERTIES WIN32_EXECUTABLE ON)
    # Some DLLs the app imports, as version, winhttp and wintrust, are no known DLLs, which Windows looks for in the app's
    # folder first: a file of their name there, as in a folder the app was downloaded to, would run inside the app. They
    # load from System32 alone.
    target_link_options(app PRIVATE -static "LINKER:--gc-sections" "LINKER:--dependent-load-flag=0x800" "$<$<CONFIG:Release>:LINKER:-s>")
else()
    # WebKitGTK's libraries are only linked against, as the system's load at run time.
    set(GTK_LIB "${CROSSBIND_GTK_SYSROOT}/usr/lib/${CROSSBIND_GTK_MULTIARCH}")
    # Look up an extension's pinned shared libraries before the base sysroot's
    # development archives. A build container path must not enter RUNPATH.
    target_link_libraries(app PRIVATE "-L${GTK_LIB}")
    target_link_libraries(app PRIVATE "${CROSSBIND_HERMES}/lib/libhermesvm_a.a" "${CROSSBIND_HERMES}/lib/libboost_context.a"
        -Wl,--as-needed webkit2gtk-4.1 javascriptcoregtk-4.1 soup-3.0 gtk-3 gdk-3 gio-2.0 gobject-2.0 glib-2.0 pthread dl)
    # The static libc++ stays inside: WebKitGTK loads the system's libstdc++, which must not bind to it.
    target_link_options(app PRIVATE "LINKER:--allow-shlib-undefined" "LINKER:--exclude-libs,ALL" "LINKER:--gc-sections"
        "$<$<CONFIG:Release>:LINKER:-s>")
endif()
