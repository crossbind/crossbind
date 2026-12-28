cmake_minimum_required(VERSION 3.28)
project(GodotIOSProbe LANGUAGES CXX)
if(NOT CMAKE_SYSTEM_NAME STREQUAL "iOS")
    message(FATAL_ERROR "This fixture requires the iOS device or simulator SDK.")
endif()

set(godot "${CMAKE_CURRENT_SOURCE_DIR}/../../extensions/godot")
set(GODOTCPP_API_VERSION "4.6" CACHE STRING "")
set(GODOTCPP_TARGET "template_release" CACHE STRING "")
set(GODOTCPP_BUILD_PROFILE "${godot}/test/desktop/profile.json" CACHE FILEPATH "")
set(GODOTCPP_USE_HOT_RELOAD OFF CACHE BOOL "")
add_subdirectory("${godot}/third_party/godot-cpp" godot-cpp)
add_library(probe STATIC "${godot}/cpp/src/entry.cpp" "${godot}/test/desktop/src/native/probe.cpp" "${PROBE_DATA}")
target_compile_features(probe PRIVATE cxx_std_17)
target_include_directories(probe PRIVATE "${godot}/cpp/include" "${godot}/cpp/src")
target_link_libraries(probe PRIVATE godot-cpp)

# A consumer links one archive containing the entry point, the game and the reduced bindings.
add_custom_command(OUTPUT libcrossbind.a
    COMMAND xcrun libtool -static -o libcrossbind.a "$<TARGET_FILE:probe>" "$<TARGET_FILE:godot-cpp>"
    DEPENDS probe godot-cpp VERBATIM)
add_custom_target(extension ALL DEPENDS libcrossbind.a)
