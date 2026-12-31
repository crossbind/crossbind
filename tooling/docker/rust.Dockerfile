# syntax=docker/dockerfile:1

# Rust's tool images: rustc and cargo, with the std of the targets one platform image builds for. A build mounts the
# one of its platform image into a step's container, read-only at /opt/crossbind/tools/rust/rust (docker run --mount
# type=image), and puts /toolchain/bin first on the PATH; no platform image carries Rust itself.
#
# `rust` holds the toolchain with the host's std alone. rust-web, rust-android, rust-linux and rust-windows are built
# FROM it by digest, as the platform images are FROM base, so Docker downloads and keeps that layer once however many
# of them a machine has. rust-web adds the wasm sysroots of the rust-sysroot image, the same bytes RUNNER=local reads.

ARG RUST_VERSION=1.101.0
ARG RUST_IMAGE=crossbind/rust:dev
ARG RUST_SYSROOT_IMAGE=crossbind/rust-sysroot:dev

# The official point-release Docker tag can lag Rust itself. Bootstrap from the last digest-pinned image and let its
# rustup install the exact stable toolchain without self-updating rustup.
FROM rust:1.98.1-slim@sha256:4cd829461bd5c4d511c32e269da9cb8929223b666519d8004e35fc8d1d771ab7 AS builder
ARG RUST_VERSION
RUN set -eu; \
    rustup toolchain install "${RUST_VERSION}" --profile minimal --no-self-update; \
    rustup default "${RUST_VERSION}"; \
    rustup toolchain list | cut -d' ' -f1 | while read -r toolchain; do \
        case "${toolchain}" in "${RUST_VERSION}"-*) continue;; esac; \
        rustup toolchain uninstall "${toolchain}"; \
    done; \
    test "$(rustup toolchain list | wc -l)" -eq 1; \
    test "$(rustc -vV | sed -n 's/^release: //p')" = "${RUST_VERSION}"

# The toolchain as every tool image holds it, with the version of the rustc that keeps its notice beside the notice.
FROM builder AS toolchain
RUN set -eu; \
    mkdir /out; \
    cp -a "$(rustc --print sysroot)" /out/toolchain; \
    /out/toolchain/bin/rustc --version > /out/toolchain/share/doc/rust/rustc-version.txt; \
    test ! -d /out/toolchain/lib/rustlib/src

FROM scratch AS rust
COPY --from=toolchain /out/toolchain /toolchain

# The std of each target a platform image builds for, but the host's, which `rust` holds.
FROM builder AS targets
COPY --chmod=755 <<'EOF' /usr/local/bin/crossbind-rust-targets
#!/bin/sh
set -eu
host="$(rustc -vV | sed -n 's/^host: //p')"
mkdir -p /out/rustlib
for target in "$@"; do
    [ "${target}" = "${host}" ] && continue
    rustup target add "${target}"
    cp -a "$(rustc --print sysroot)/lib/rustlib/${target}" /out/rustlib/
done
EOF

# Stock stable target stds - no bootstrap, unlike the emscripten MT sysroot.
FROM targets AS android-targets
RUN crossbind-rust-targets aarch64-linux-android x86_64-linux-android armv7-linux-androideabi

# The stock stable std of every addon target, for Rust packages and app-local Rust; addons link them against the
# linux image's sysroots.
FROM targets AS linux-targets
RUN crossbind-rust-targets x86_64-unknown-linux-gnu aarch64-unknown-linux-gnu x86_64-unknown-linux-musl aarch64-unknown-linux-musl

# The stock stable std of both addon targets, for Rust packages and app-local Rust; the gnullvm targets are the ones
# built for the windows image's llvm-mingw.
FROM targets AS windows-targets
RUN crossbind-rust-targets x86_64-pc-windows-gnullvm aarch64-pc-windows-gnullvm

FROM ${RUST_SYSROOT_IMAGE} AS sysroot

# rustc takes --sysroot globally, and build scripts and proc-macros compile for the HOST - so each variant has to be a
# complete sysroot, not just the wasm tree. A relative link to the toolchain's own host target, two folders over in
# the tool image, costs nothing and makes `--sysroot <variant>` correct for every unit in the graph. `current` keeps
# the version out of the CLI: it points at whatever this image shipped.
FROM builder AS web-sysroot
COPY --from=sysroot /opt/crossbind/rust /out/sysroot
RUN set -eu; \
    host="$(rustc -vV | sed -n 's/^host: //p')"; \
    version="$(ls /out/sysroot)"; \
    for variant in st mt; do \
      ln -s "../../../../../toolchain/lib/rustlib/${host}" "/out/sysroot/${version}/${variant}/lib/rustlib/${host}"; \
    done; \
    ln -s "${version}" /out/sysroot/current
# Prove each sysroot is consumable the way the CLI will consume it - stable rustc, no -Z, the same target features
# and panic strategy. A sysroot whose std was built with a different panic strategy compiles fine here and fails in
# the consumer with "does not have the panic strategy", so the image build is where that has to surface.
RUN set -eu; \
    ln -s "$(rustc --print sysroot)" /out/toolchain; \
    test -d "/out/sysroot/current/mt/lib/rustlib/$(rustc -vV | sed -n 's/^host: //p')"; \
    mkdir -p /tmp/sysroot-probe/src; cd /tmp/sysroot-probe; \
    printf '[package]\nname="probe"\nversion="0.0.0"\nedition="2021"\n[lib]\ncrate-type=["staticlib"]\n[profile.release]\npanic="abort"\n[workspace]\n' > Cargo.toml; \
    printf 'pub fn f() -> usize { vec![1u32,2,3].iter().sum::<u32>() as usize }\n' > src/lib.rs; \
    sep="$(printf '\037')"; \
    for variant in st mt; do \
      features=""; \
      [ "$variant" = mt ] && features="${sep}-Ctarget-feature=+atomics,+bulk-memory,+mutable-globals"; \
      CARGO_HOME=/tmp/sysroot-probe/.cargo \
      CARGO_ENCODED_RUSTFLAGS="--sysroot${sep}/out/sysroot/current/${variant}${features}" \
        cargo build --release --target wasm32-unknown-emscripten --target-dir "/tmp/sysroot-probe/t-${variant}"; \
    done; \
    rm -rf /tmp/sysroot-probe /out/toolchain

FROM ${RUST_IMAGE} AS rust-web
COPY --from=web-sysroot /out/sysroot /sysroot

FROM ${RUST_IMAGE} AS rust-android
COPY --from=android-targets /out/rustlib/ /toolchain/lib/rustlib/

FROM ${RUST_IMAGE} AS rust-linux
COPY --from=linux-targets /out/rustlib/ /toolchain/lib/rustlib/

FROM ${RUST_IMAGE} AS rust-windows
COPY --from=windows-targets /out/rustlib/ /toolchain/lib/rustlib/
