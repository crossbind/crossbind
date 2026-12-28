#!/bin/sh
set -eu
export PATH="/rust/toolchain/bin:/opt/llvm-mingw/bin:$PATH"
bin=CrossbindProbe/Binaries/Win64
cpp=x86_64-w64-mingw32-clang++
"$cpp" --version
rustc --version
"$cpp" -std=c++20 -O2 -static -shared -s -Wl,--no-insert-timestamp producer.cpp probe.def -o "$bin/CrossbindProbeCpp.dll"
rustc --edition=2024 --target=x86_64-pc-windows-gnullvm --crate-type=cdylib -O \
    -Cpanic=abort -Cstrip=symbols -Clinker=x86_64-w64-mingw32-clang -Clink-arg=-Wl,--no-insert-timestamp \
    producer.rs -o "$bin/CrossbindProbeRust.dll"
"$cpp" -std=c++20 -O2 -static -Wall -Wextra -Werror -Wl,--no-insert-timestamp \
    -ICrossbindProbe/Source/CrossbindProbe/Private host.cpp -o host.exe
for file in "$bin"/*.dll host.exe; do
    llvm-readobj --file-headers --coff-exports --coff-imports "$file" > "$(basename "$file").txt"
done
