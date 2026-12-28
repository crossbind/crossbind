cmake_minimum_required(VERSION 3.19)
project(CheckCreatorPlugin LANGUAGES CXX)

# Compile the plugin and generate the registry with the real 3.8.7 headers and
# CMake hooks, without linking a game or pulling in the renderer.
set(ENGINE_NAME cocos_engine)
set(USE_PLUGINS ON)
set(USE_SE_V8 ON)
set(SKIP_SCAN_PLUGINS ON)
set(CMAKE_CXX_STANDARD 17)
add_library(cocos_engine STATIC "${COCOS_X_PATH}/cocos/plugins/Plugins.cpp")
target_include_directories(cocos_engine PUBLIC
    "${COCOS_X_PATH}/cocos" "${COCOS_X_PATH}" "${V8_HEADERS}" "${BOOST_HEADERS}")
target_compile_definitions(cocos_engine PUBLIC CC_PLATFORM=4 CC_PLATFORM_MACOS=4)
include("${COCOS_X_PATH}/../templates/cmake/common.cmake")
cc_common_before_target(creator_probe)
include("${CC_PROJECT_DIR}/PreCrossbindProbe.cmake")
if(NOT CC_REGISTERED_PLUGINS STREQUAL "crossbind_probe")
    message(FATAL_ERROR "Missing or repeated crossbind_probe registration")
endif()

# Node supplies a separate V8 host to exercise the very same functions. Never
# link Node's V8 to the Creator plugin or reuse objects across the two ABIs.
add_library(host MODULE host.cpp)
target_include_directories(host PRIVATE "${NODE_HEADERS}" "${CC_PROJECT_DIR}/crossbind")
set_target_properties(host PROPERTIES PREFIX "" SUFFIX ".node" CXX_STANDARD 20)
target_link_options(host PRIVATE -undefined dynamic_lookup)
if(CROSSBIND_PRODUCER STREQUAL "cpp")
    target_sources(host PRIVATE "${CC_PROJECT_DIR}/crossbind/producer.cpp")
else()
    add_dependencies(host crossbind_rust)
    target_link_libraries(host PRIVATE "${probe_lib}")
endif()
