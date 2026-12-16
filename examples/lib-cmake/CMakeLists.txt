cmake_minimum_required(VERSION 3.28)
set(CMAKE_CXX_STANDARD 11)

# crossbind builds this package on its own, then links the installed archive into each consumer.
project(lib-cmake)

add_library(${PROJECT_NAME} STATIC ${CMAKE_CURRENT_SOURCE_DIR}/src/native/samplebasiccmake.cpp)

target_include_directories(${PROJECT_NAME} PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR}/src/native
)

install(TARGETS ${PROJECT_NAME} ARCHIVE DESTINATION lib)
install(DIRECTORY src/native/ DESTINATION include FILES_MATCHING PATTERN "*.h")
