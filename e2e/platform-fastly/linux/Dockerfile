# The image contains only toolchains. Build with this file as stdin, without a source context.
FROM node:26.15.1-trixie-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e AS node
FROM rust:1.99.1-slim-trixie@sha256:f6c4a35d21dbb3c89d7a8d056c193e94fc09037f2b58dd858b09c39a47dd02d7
RUN apt-get -o Acquire::Retries=3 update && \
    apt-get install -y --no-install-recommends xz-utils=5.8.1-1+deb13u2 libatomic1=14.2.0-19 && \
    rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node
ENV CARGO_NET_OFFLINE=true
RUN test "$(node --version)" = v26.15.1 && rustc --version | grep '^rustc 1.99.1 ' && cargo --version
