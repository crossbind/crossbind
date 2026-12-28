#!/bin/sh
set -eu

test "$(node -p process.arch)" = "$1"
native=/work/overrides/@rollup/rollup-linux-"$1"-gnu
cache=/work/fastly-cache
export CROSSBIND_FASTLY_CACHE="$cache" CROSSBIND_FASTLY_OFFLINE=1
fixture=/work/e2e/platform-fastly
mkdir -p "$HOME" "$native" "$fixture" "$cache/cargo"
tar --no-same-owner -xf /archives/rollup.tgz -C "$native" --strip-components=1 \
    package/package.json package/LICENSE.md "package/rollup.linux-$1-gnu.node"
cp /archives/*.tar.gz /archives/rust-std.tar.xz "$cache"
# Cargo validates and extracts the locked .crate archives itself. No host src or target trees.
cp -R /registry "$cache/cargo/"
cp -R /source/. "$fixture/"
cd "$fixture"
test ! -e dist
test ! -e .crossbind
node verify.mjs
cd dist
sha256sum cpp.wasm rust.wasm cpp.tar.gz rust.tar.gz > /proof/SHA256SUMS
cp cpp.wasm rust.wasm cpp.tar.gz rust.tar.gz /proof/
cd /proof
sha256sum -c SHA256SUMS
cat SHA256SUMS
