#!/bin/sh
# A compiler writing its object onto a project Docker Desktop shares from a Windows host is slow: a 2.4 MB object took
# 22 s there, against 1.7 s inside the container, which cp then copied out in 0.03 s. The object is written in the
# container, then copied to where the build asked for it, under another name first, so that an interrupted copy
# leaves nothing make would take for the object.
out=
prev=
for arg; do
    if [ "$prev" = -o ]; then out=$arg; fi
    prev=$arg
done
case $out in '' | - | /dev/*) exec "$@" ;; esac
dir=$(mktemp -d) || exit
trap 'rm -rf "$dir"' EXIT
count=$#
prev=
for arg; do
    if [ "$prev" = -o ]; then set -- "$@" "$dir/${out##*/}"; else set -- "$@" "$arg"; fi
    prev=$arg
done
shift "$count"
"$@" || exit
cp "$dir/${out##*/}" "$out.crossbind-tmp" && mv -f "$out.crossbind-tmp" "$out"
