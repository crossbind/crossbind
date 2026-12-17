# The web toolchain image this repository's crossbind pins, and its Rust tool image; scripts/build-image.mjs passes
# both in.
ARG BASE_IMAGE
ARG RUST_TOOL
FROM ${RUST_TOOL} AS rust-tool
FROM ${BASE_IMAGE}

USER root
# bubblewrap is the compile sandbox; tini reaps what the sandboxes leave behind and passes signals on, which
# node as PID 1 does neither. No setuid program is left for anything to climb through.
RUN apt-get update \
    && apt-get install -y --no-install-recommends bubblewrap=0.12.0-1~deb13u1 tini=0.19.0-3+b8 \
    && rm -rf /var/lib/apt/lists/* \
    && find / -xdev -perm /6000 -type f -exec chmod a-s {} +

# Rust, where a build mounts its tool image beside the web image: crossbind's local runner here finds cargo on the PATH
# and the wasm sysroots in the tool's tree.
COPY --from=rust-tool / /opt/crossbind/tools/rust/rust/
ENV PATH=/opt/crossbind/tools/rust/rust/toolchain/bin:${PATH}

# crossbind from this repository with the dependencies its lockfile pins (scripts/build-image.mjs), so the CLI and
# the toolchain image it pins always match. Nothing is fetched or run.
COPY crossbind /opt/playground/cli/node_modules/crossbind
RUN node -e "const dir = '/opt/playground/cli/node_modules/crossbind'; require('node:fs').symlinkSync(dir + '/' + require(dir + '/package.json').bin.crossbind, '/opt/playground/cli/crossbind')" \
    && mkdir -p /opt/playground/home/.crossbind /srv/playground \
    && printf '{"RUNNER":"local"}' > /opt/playground/home/.crossbind/config.json \
    && chown crossbind:crossbind /srv/playground

COPY compiler /opt/playground/compiler
# The project's cpp and rust extensions import crossbind/kit from the same CLI that runs the build.
RUN ln -s /opt/playground/cli/node_modules/crossbind /opt/playground/compiler/template/node_modules/crossbind

# Built once at the path every compile reuses, so cmake's cache and emscripten's library cache start warm. warm.js
# imports the template bindings and warms all crates and Conan packages. The builds it leaves under
# HOME become the store each compile works from offline (compiler/compile.js). The template's conan.lock and
# crossbind.cargo.lock pin the Conan recipes and the crates: a build that resolved others stops at the diff, which
# shows the lock to commit. The build runs as the server's user, and root copies what it leaves into a new template,
# with no setuid bits, which the server then cannot change; in one layer, so the image holds the tree once.
RUN runuser -u crossbind -- sh -ec ' \
        cp -R /opt/playground/compiler/template /srv/playground/work; \
        node /opt/playground/compiler/warm.js /srv/playground/work; \
        mkdir -p /tmp/home/.crossbind; \
        cp /opt/playground/home/.crossbind/config.json /tmp/home/.crossbind/; \
        cd /srv/playground/work; \
        jpeg=node_modules/@crossbind/extension-jpegturbo-wasm; \
        if [ ! -d "$jpeg/dist" ]; then \
            (cd "$jpeg" && HOME=/tmp/home node /opt/playground/cli/crossbind build -p wasm -a wasm32 -t st); \
            rm -rf "$jpeg/.crossbind"; \
        fi; \
        HOME=/tmp/home node /opt/playground/cli/crossbind build -p wasm -a wasm32 -t st -o browser -b debug --bind-imports; \
        diff -u /opt/playground/compiler/template/conan.lock conan.lock; \
        diff -u /opt/playground/compiler/template/crossbind.cargo.lock crossbind.cargo.lock; \
        mkdir /srv/playground/store; \
        mv /tmp/home/.crossbind/cache/cargo /srv/playground/store/cargo; \
        mv /tmp/home/.crossbind/cache/conan-local /srv/playground/store/conan' \
    && rm -rf /srv/playground/template \
    && cp -dR --preserve=mode,timestamps /srv/playground/work /srv/playground/template \
    && find /srv/playground/template -perm /6000 -type f -exec chmod a-s {} + \
    && rm -rf /srv/playground/work /tmp/home

USER crossbind
EXPOSE 8080
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "/opt/playground/compiler/server.js"]
