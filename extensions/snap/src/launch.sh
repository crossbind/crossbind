#!/bin/sh
# The graphics drivers' snap and the GNOME runtime each set up the app's environment, then start what follows them.
exec "$SNAP/gpu-2404/bin/gpu-2404-provider-wrapper" "$SNAP/gnome-platform/command-chain/desktop-launch" "$@"
