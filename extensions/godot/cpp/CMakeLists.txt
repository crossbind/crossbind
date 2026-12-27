cmake_minimum_required(VERSION 3.28)
project("${PROJECT_NAME}" C CXX)

# One GDExtension library: godot-cpp, crossbind's entry and the project's code, which the core's CMake project
# (CROSSBIND_CMAKE) compiles with the libraries. One tree, so that godot-cpp's generated headers and its public
# definitions and options reach the project's sources.
add_subdirectory("${CMAKE_CURRENT_SOURCE_DIR}/../third_party/godot-cpp" godot-cpp)
add_subdirectory("${CROSSBIND_CMAKE}" crossbind)

# CROSSBIND_GODOT_DATA is the build's: the libraries' data and environment for this machine.
target_sources("${PROJECT_NAME}" PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/src/entry.cpp" "${CROSSBIND_GODOT_DATA}")
target_include_directories("${PROJECT_NAME}" PRIVATE "${CMAKE_CURRENT_SOURCE_DIR}/include" "${CMAKE_CURRENT_SOURCE_DIR}/src")
# The core's project links with the plain signature, which CMake does not let a target mix with the keyword one.
target_link_libraries("${PROJECT_NAME}" godot-cpp)
set_target_properties("${PROJECT_NAME}" PROPERTIES
    PREFIX "" SUFFIX "" OUTPUT_NAME "${CROSSBIND_GODOT_FILE}"
    LIBRARY_OUTPUT_DIRECTORY "${CMAKE_BINARY_DIR}" RUNTIME_OUTPUT_DIRECTORY "${CMAKE_BINARY_DIR}"
    CXX_VISIBILITY_PRESET hidden VISIBILITY_INLINES_HIDDEN ON)

# Only Godot's entry leaves the library.
if(CMAKE_SYSTEM_NAME STREQUAL "Darwin")
    target_link_options("${PROJECT_NAME}" PRIVATE "LINKER:-exported_symbol,_crossbind_init" "LINKER:-dead_strip")
elseif(CMAKE_SYSTEM_NAME STREQUAL "Linux" OR ANDROID)
    target_link_options("${PROJECT_NAME}" PRIVATE "LINKER:--no-undefined" "LINKER:--version-script=${CMAKE_CURRENT_SOURCE_DIR}/exports.map")
    set_property(TARGET "${PROJECT_NAME}" APPEND PROPERTY LINK_DEPENDS "${CMAKE_CURRENT_SOURCE_DIR}/exports.map")
elseif(MINGW)
    # LLVM-MinGW discards the inline engine class registrars and their associated
    # constructors in optimized builds. Override godot-cpp's public --gc-sections
    # after its own options so that classes such as FileAccess still register.
    target_link_options(godot-cpp INTERFACE "LINKER:--no-gc-sections")
elseif(NOT WIN32)
    # On Windows GDE_EXPORT marks crossbind_init with __declspec(dllexport).
    message(FATAL_ERROR "crossbind: unsupported Godot library platform ${CMAKE_SYSTEM_NAME}.")
endif()
