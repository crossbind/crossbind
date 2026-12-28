#!/bin/sh
# Run as an ordinary user on Linux x64 after run.mjs. Pass the locally built
# archive to override the default. Headless mode exercises no display or input.
set -eu
[ "$(uname -s)-$(uname -m)" = Linux-x86_64 ] && [ "$(id -u)" != 0 ] || {
    echo 'Run this test as a non-root Linux x64 user.' >&2
    exit 1
}
archive=${1:-"$(dirname "$0")/game/dist/godot-probe-linux-x64.steam.tar.gz"}
scratch=$(mktemp -d "$PWD/deck-session.XXXXXX")
trap 'chmod -R u+w "$scratch" && rm -rf "$scratch"' EXIT
tar -xzf "$archive" -C "$scratch" ./content/linux-x64
test ! -L "$scratch/content"
test -z "$(find "$scratch/content/linux-x64" -type l -print)"
game="$scratch/Steam Library/steamapps/common/Crossbind Probe"
mkdir -p "$(dirname "$game")"
mv "$scratch/content/linux-x64" "$game"
chmod -R a-w "$game"
test ! -w "$game"
test -x "$game/launch.sh"
test -x "$game/godot-probe.x86_64"

# Launch from another working directory. The scene must quit by itself before
# the timeout. Request the Deck resolution without asserting rendered pixels.
play() {
    home="$scratch/Player $1"
    mkdir -p "$home" || return 1
    log="$home/$2.log"
    env -i PATH="$PATH" HOME="$home" XDG_DATA_HOME="$home/data" XDG_CONFIG_HOME="$home/config" \
        XDG_CACHE_HOME="$home/cache" LANG=C.UTF-8 \
        timeout 45 "$game/launch.sh" --headless --resolution 1280x800 >"$log" 2>&1
}
expect_game() {
    play "$1" "$2" || { cat "$log"; exit 1; }
    cat "$log"
    grep -Fxq 'CrossbindProbe.add(17, 25) = 42' "$log"
    grep -Fxq 'CrossbindProbe.read_data() = 42' "$log"
    user="$home/data/godot/app_userdata/Crossbind Probe"
    set -- "$user/crossbind/data/"*/probe.txt
    [ "$#" = 1 ] && [ "$(cat "$1")" = 42 ] || { echo 'Missing profile data.' >&2; exit 1; }
}
expect_game A first
first="$user"
# The probe has no save UI. A marker in user:// detects accidental profile loss.
echo 'slot one' >"$first/save.txt"
mv "$first/crossbind/data" "$scratch/removed-cache"
expect_game B first
test ! -e "$user/save.txt"
test ! -e "$first/crossbind/data"
expect_game A second
test "$(cat "$first/save.txt")" = 'slot one'
echo 'PASS relocated, read-only game and two isolated profiles with save and cache recovery'

# Cached native data cannot substitute for the game pack.
chmod u+w "$game"
mv "$game/godot-probe.pck" "$scratch/removed.pck"
chmod a-w "$game"
status=0
play A missing-pack || status=$?
if [ "$status" != 1 ] || ! grep -Fq '.pck file missing' "$log"; then
    echo "Unexpected missing-pack result ($status)" >&2
    cat "$log" >&2
    exit 1
fi
echo 'PASS missing game pack fails before cached data can mask it'
chmod u+w "$game"
mv "$scratch/removed.pck" "$game/godot-probe.pck"
chmod a-w "$game"
expect_game A repaired
test "$(cat "$first/save.txt")" = 'slot one'
echo 'PASS restoring the game pack recovers play without resetting the profile'
