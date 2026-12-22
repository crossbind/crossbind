cmake_minimum_required(VERSION 3.28)
set(CMAKE_CXX_STANDARD 20)
project("${PROJECT_NAME}")

option(BUILD_BRIDGE "Build Bridge" OFF)
option(BUILD_SOURCE "Build Source" OFF)

foreach(depend IN ZIP_LISTS DEPENDS_CMAKE_PATHS DEPENDS_CMAKE_NAMES DEPENDS_ARCHIVE_NAMES)
    # Source-cmake packages are linked (and their PUBLIC includes propagated) by this exact
    # name below, so their CMakeLists must create the target as CROSSBIND_LIB_NAME.
    set(CROSSBIND_LIB_NAME "${depend_1}")
    add_subdirectory("${depend_0}" "${CMAKE_CURRENT_BINARY_DIR}/dependencies/${depend_1}")
    # A legacy prebuilt can expose its declared archive name. Only accept an
    # interface created here, never a similarly named target from another package.
    if(NOT TARGET "${CROSSBIND_LIB_NAME}" AND TARGET "${depend_2}")
        get_property(local_targets DIRECTORY "${depend_0}" PROPERTY BUILDSYSTEM_TARGETS)
        get_target_property(kind "${depend_2}" TYPE)
        if("${depend_2}" IN_LIST local_targets AND kind STREQUAL "INTERFACE_LIBRARY")
            add_library("${CROSSBIND_LIB_NAME}" ALIAS "${depend_2}")
        endif()
    endif()
    if(NOT TARGET "${CROSSBIND_LIB_NAME}")
        message(FATAL_ERROR "crossbind: ${depend_0}/CMakeLists.txt did not define target '${CROSSBIND_LIB_NAME}'. "
            "Rebuild the library for ${PROJECT_TARGET_HOST} with this version of crossbind or install a matching package.")
    endif()
endforeach()

# CONFIGURE_DEPENDS: make reruns CMake, with the values crossbind's last configure gave, when a matched file is added
# or removed, as crossbind configures again only when the configure's own inputs change. CMake rejects the flag with
# no expression after it.
set(BUILD_SRC_FILES "")
if (BUILD_SOURCE AND NOT "${NATIVE_GLOB}" STREQUAL "")
    file(GLOB_RECURSE BUILD_SRC_FILES CONFIGURE_DEPENDS ${NATIVE_GLOB})
endif()

if (BUILD_BRIDGE)
    file(GLOB BRIDGE_SRC_FILES CONFIGURE_DEPENDS "${BRIDGE_DIR}/*.i.cpp;${EXTERNAL_BRIDGE_GLOB}")
endif(BUILD_BRIDGE)

set(EXTERNAL_SRC_FILES "")
if (NOT "${EXTERNAL_NATIVE_GLOB}" STREQUAL "")
    file(GLOB_RECURSE EXTERNAL_SRC_FILES CONFIGURE_DEPENDS ${EXTERNAL_NATIVE_GLOB})
endif()

set(SRC_FILES "${BUILD_SRC_FILES}" "${BRIDGE_SRC_FILES}" "${EXTERNAL_SRC_FILES}")
add_library("${PROJECT_NAME}" "${BUILD_TYPE}" ${SRC_FILES})

set(EXTRA_LINK_LIBRARIES "")
if(ANDROID)
    set(EXTRA_LINK_LIBRARIES "log")
endif()

if (NOT "${COMPILE_OPTIONS}" STREQUAL "")
    target_compile_options("${PROJECT_NAME}" PUBLIC "${COMPILE_OPTIONS}")
endif()

if (NOT ${CMAKE_SYSTEM_NAME} STREQUAL "")
    target_link_libraries("${PROJECT_NAME}" "${DEPENDS_CMAKE_NAMES}" "${CROSSBIND_ARCHIVES}" "${EXTRA_LINK_LIBRARIES}")
endif()

set(HEADER_FILES "")
if (NOT "${HEADER_GLOB}" STREQUAL "")
    file(GLOB_RECURSE HEADER_FILES CONFIGURE_DEPENDS ${HEADER_GLOB})
endif()
target_include_directories("${PROJECT_NAME}" PUBLIC "${HEADER_DIR}")

install(TARGETS "${PROJECT_NAME}" DESTINATION "lib")
if(NOT "${HEADER_FILES}" STREQUAL "")
    target_sources("${PROJECT_NAME}"
        PUBLIC FILE_SET HEADERS
        BASE_DIRS "${HEADER_DIR}"
        FILES "${HEADER_FILES}")
    install(TARGETS "${PROJECT_NAME}" FILE_SET HEADERS DESTINATION "include")
endif()

if (BUILD_SOURCE)

endif(BUILD_SOURCE)

if (BUILD_BRIDGE)
    install(TARGETS "${PROJECT_NAME}")
endif(BUILD_BRIDGE)
unset(BUILD_BRIDGE CACHE)
