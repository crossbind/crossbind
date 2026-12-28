# Only the emulator runs in Linux. The guest has no network, sharing, or write access to the build.
FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979
RUN apt-get update && apt-get install --no-install-recommends -y qemu-system-x86 xorriso
WORKDIR /vm
