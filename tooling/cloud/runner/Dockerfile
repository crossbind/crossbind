# A crossbind cloud runner: the toolchain image crossbind pins for one role, its Rust tool image, and the runner of
# core/crossbind/src/runner. scripts/build-image.mjs writes the images and the role into the ARG lines, since wrangler
# passes no build arguments; wrangler builds for linux/amd64.
ARG BASE_IMAGE
ARG RUST_TOOL
FROM ${RUST_TOOL} AS rust-tool
FROM ${BASE_IMAGE}
ARG BASE_IMAGE
ARG RUNNER_ROLE
ARG RUST_TOOL

USER root
COPY runner /opt/crossbind/runner
COPY entrypoint.sh /opt/crossbind/entrypoint.sh
RUN chmod 0755 /opt/crossbind/entrypoint.sh

# The role's Rust tool image, where a build mounts it, which the runner names to the builds it serves.
COPY --from=rust-tool / /opt/crossbind/tools/rust/rust/

# Python's requests reads its own CA bundle unless pointed at the system one, which the entrypoint extends.
ENV CROSSBIND_RUNNER_IMAGE=${BASE_IMAGE} CROSSBIND_RUNNER_ROLE=${RUNNER_ROLE} REQUESTS_CA_BUNDLE=/etc/ssl/certs/ca-certificates.crt \
    CROSSBIND_RUNNER_TOOLS="{\"rust\":\"${RUST_TOOL}\"}" PATH=/opt/crossbind/tools/rust/rust/toolchain/bin:${PATH}
EXPOSE 8787
ENTRYPOINT ["/opt/crossbind/entrypoint.sh"]
