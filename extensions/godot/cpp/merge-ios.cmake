cmake_minimum_required(VERSION 3.28)

# libtool merges the union of the inputs' CPUs. With an arm64-only dependency that
# leaves a simulator slice that advertises x86_64 but lacks the dependency's symbols.
set(common arm64 x86_64)
foreach(archive IN LISTS archives)
    execute_process(COMMAND xcrun lipo -archs "${archive}" OUTPUT_VARIABLE cpus
        OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
    string(REPLACE " " ";" available "${cpus}")
    foreach(cpu IN LISTS common)
        if(NOT cpu IN_LIST available)
            list(REMOVE_ITEM common "${cpu}")
        endif()
    endforeach()
    if(NOT common)
        message(FATAL_ERROR "crossbind: no common iOS architecture for the Godot extension and ${archive} (${cpus}).")
    endif()
endforeach()

list(LENGTH common count)
if(count EQUAL 1)
    set(filter -arch_only ${common})
endif()
execute_process(COMMAND xcrun libtool -static ${filter} -o "${output}" ${archives} COMMAND_ERROR_IS_FATAL ANY)
