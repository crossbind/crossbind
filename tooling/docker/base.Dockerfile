# syntax=docker/dockerfile:1

# The common layer of the crossbind image family: host build tools and Node. Nothing above Debian
# is inherited. Node and (in web.Dockerfile) Emscripten are copied out of digest-pinned upstream
# images. Rust is a tool image of its own (rust.Dockerfile), which a build mounts beside the image.
# The runtime layout - PATH, Node version, CARGO_HOME, cache permissions - is ours to guarantee.

FROM node:26.14.0-trixie-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS node

FROM debian:trixie-slim@sha256:8aa5a7bf5a1955bddbe7d74fcdd0b91ab30e74362a8b73af672b0481b35b44a0 AS os

# A digest-pinned base keeps the package versions it shipped with, so patched ones are pulled in
# explicitly; --with-new-pkgs lets a security fix bring a new dependency without removing anything.
RUN apt-get update && apt-get upgrade -y --with-new-pkgs && apt-get install -y --no-install-recommends \
        build-essential \
        ca-certificates \
        cmake \
        curl \
        file \
        git \
        libpcre2-8-0 \
        make \
        patch \
        perl \
        pkg-config \
        python3 \
        sqlite3 \
        unzip \
        wget \
        xz-utils \
        zip \
    && rm -rf /var/lib/apt/lists/*

COPY --chmod=755 download.sh /usr/local/bin/crossbind-download
COPY --chmod=755 retry-network.sh /usr/local/bin/crossbind-retry-network

# Built here rather than fetched: no upstream ships a binary of the fork.
FROM os AS swig

ARG SWIG_REV=d1ad8a01efb8712b16047134f5c70703ce4f0009
ARG SWIG_SHA256=8ec28db09b5b84fe132b8113c75173ed84df5ce3719e7b4dc52066042cd4f7b2

RUN apt-get update && apt-get install -y --no-install-recommends automake bison libbison-dev libpcre2-dev
WORKDIR /src
RUN crossbind-download "https://github.com/crossbind/swig/archive/${SWIG_REV}.zip" swig.zip && \
    echo "${SWIG_SHA256}  swig.zip" | sha256sum -c - && \
    unzip -q swig.zip && \
    cd "swig-${SWIG_REV}" && \
    cmake . && \
    make -j"$(nproc)" && \
    make install DESTDIR=/out && \
    mkdir -p /out/licenses && \
    cp LICENSE LICENSE-GPL LICENSE-UNIVERSITIES /out/licenses/

# Conan runs on Debian's Python from a venv of the wheels conan-requirements.txt pins by hash. pip
# is removed once they are in, so only Conan and the packages it imports ship, each with its texts.
FROM os AS conan

RUN apt-get update && apt-get install -y --no-install-recommends python3-venv
COPY conan-requirements.txt /tmp/conan-requirements.txt
RUN set -eu; \
    python3 -m venv /opt/conan; \
    /opt/conan/bin/pip install --no-cache-dir --disable-pip-version-check --require-hashes --only-binary :all: --no-deps -r /tmp/conan-requirements.txt; \
    /opt/conan/bin/pip check; \
    /opt/conan/bin/pip uninstall --yes pip; \
    /opt/conan/bin/conan --version; \
    for info in /opt/conan/lib/python3*/site-packages/*.dist-info; do \
      name="$(basename "${info}" .dist-info)"; \
      mkdir -p "/out/licenses/${name}"; \
      find "${info}" -type f \( -iname 'LICEN[CS]E*' -o -iname 'COPYING*' -o -iname 'NOTICE*' \) -exec cp {} "/out/licenses/${name}/" \; ; \
      [ -n "$(ls -A "/out/licenses/${name}")" ] || { echo "no license text in ${info}" >&2; exit 1; }; \
    done

FROM os AS sccache

# The compiler cache crossbind's builds go through when CROSSBIND_SCCACHE is set: mozilla/sccache's static musl build,
# which runs on every image.
ARG SCCACHE_VERSION=0.19.0
ARG SCCACHE_SHA256_AMD64=aa73c7270c997894038c0d8f0d297865f57569e1687883322bc431713d4bb9dd
ARG SCCACHE_SHA256_ARM64=3e47fc4a71b1ddd1b4294a0de9d34498922fdf41e3cd0bda5df3954e3d6deb9d
ARG TARGETARCH
RUN set -eu; \
    case "${TARGETARCH}" in \
        amd64) arch=x86_64; sha256="${SCCACHE_SHA256_AMD64}";; \
        arm64) arch=aarch64; sha256="${SCCACHE_SHA256_ARM64}";; \
        *) echo "sccache has no static build for ${TARGETARCH}" >&2; exit 1;; \
    esac; \
    name="sccache-v${SCCACHE_VERSION}-${arch}-unknown-linux-musl"; \
    crossbind-download "https://github.com/mozilla/sccache/releases/download/v${SCCACHE_VERSION}/${name}.tar.gz" /tmp/sccache.tar.gz; \
    echo "${sha256}  /tmp/sccache.tar.gz" | sha256sum -c -; \
    tar -xzf /tmp/sccache.tar.gz -C /tmp; \
    mkdir -p /out; \
    install -m 755 "/tmp/${name}/sccache" /out/sccache; \
    cp "/tmp/${name}/LICENSE" /out/sccache-LICENSE; \
    test "$(/out/sccache --version)" = "sccache ${SCCACHE_VERSION}"

FROM os AS base

# Safe default for direct consumers. The CLI still overrides this with the host uid:gid so bind
# mount outputs remain owned by the developer rather than by this fixed image account.
RUN groupadd --gid 10001 crossbind && \
    useradd --uid 10001 --gid 10001 --no-log-init --create-home --shell /bin/sh crossbind

# Node alone: crossbind runs no npm in its images, and the npm a Node release bundles vendors packages
# with fixable HIGH CVEs that no npm release has picked up yet (tar 7.5.22 in December 2026, fixed in tar 8).
COPY --from=node /usr/local/bin/node /usr/local/bin/node

# The toolchain trees are read-only image content; CARGO_HOME, for the cargo of Rust's tool image,
# and CONAN_HOME are the mutable halves and live outside them so a named volume can take them over.
# 0777 because containers run as the host uid, which has no passwd entry and therefore no writable
# HOME of its own.
ENV CARGO_HOME=/var/cache/crossbind/cargo \
    CONAN_HOME=/var/cache/crossbind/conan \
    PATH=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
RUN mkdir -p "${CARGO_HOME}" && chmod 0777 "${CARGO_HOME}"

COPY --from=conan /opt/conan /opt/conan
RUN ln -s /opt/conan/bin/conan /usr/local/bin/conan && mkdir -p "${CONAN_HOME}" && chmod 0777 "${CONAN_HOME}"

COPY --from=swig /out/usr/local/bin/swig /usr/local/bin/swig
COPY --from=swig /out/usr/local/share/swig /usr/local/share/swig

COPY --from=sccache /out/sccache /usr/local/bin/sccache

# Texts for what this layer redistributes; apt packages keep Debian's /usr/share/doc convention.
COPY --from=node /usr/local/LICENSE /opt/licenses/node-LICENSE
COPY --from=swig /out/licenses/LICENSE /opt/licenses/swig-LICENSE
COPY --from=swig /out/licenses/LICENSE-GPL /opt/licenses/swig-LICENSE-GPL
COPY --from=swig /out/licenses/LICENSE-UNIVERSITIES /opt/licenses/swig-LICENSE-UNIVERSITIES
COPY --from=conan /out/licenses /opt/licenses/conan/
COPY --from=sccache /out/sccache-LICENSE /opt/licenses/sccache-LICENSE
COPY licenses-README.md /opt/licenses/README.md

WORKDIR /
USER 10001:10001
