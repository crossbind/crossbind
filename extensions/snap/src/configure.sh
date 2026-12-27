#!/bin/sh
# Makes the font cache as the snap is installed, so that the app's first start does not wait for it.
exec "$SNAP/gnome-platform/command-chain/hooks-configure-fonts" true
