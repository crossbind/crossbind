#!/bin/sh
set -eu

# In this locked graph Cargo gives each Wasm crate different symbol metadata
# depending on the compiler host. Key only those crates by package, version,
# target and configuration. Keep Cargo's file names and host builds intact.
target=
config=
previous=
for arg do
    case "$previous" in
        --target) target=$arg ;;
        --crate-name|--crate-type|--cfg) config="$config:$previous=$arg" ;;
    esac
    previous=$arg
done
if [ "$target" = wasm32-wasip1 ]; then
    previous=
    for arg do
        shift
        case "$previous:$arg" in
            -C:metadata=*) arg="metadata=${CARGO_PKG_NAME:?}@${CARGO_PKG_VERSION:?}:$target$config" ;;
        esac
        set -- "$@" "$arg"
        previous=$arg
    done
fi
# Preserve the jobserver file descriptors Cargo passed to rustc.
exec "$@"
