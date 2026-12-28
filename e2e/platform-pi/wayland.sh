#!/bin/sh
# Used only inside the disposable arm64 Debian container created by wayland.mjs.
set -eu
test -f /.dockerenv
profile=/run/kiosk-test
autostart=$profile/.config/labwc/autostart

if [ "$1" = monitor ]; then
    # labwc executes its user's autostart file. This session client only reads the
    # compositor's advertised seat capabilities and waits for the page's report.
    test "$(id -u)" != 0
    test -S "$XDG_RUNTIME_DIR/$WAYLAND_DISPLAY"
    test "$(cat "/proc/$LABWC_PID/comm")" = labwc
    wayland-info >"$profile/wayland.info"
    for _ in $(seq 1 200); do
        if test -f "$profile/started" && test "$(cat "$profile/started")" = "$LABWC_PID" &&
            grep -q '^KIOSK_READY ' "$profile/kiosk.log"; then
            awk -v backend="$WLR_BACKENDS" '
                /^interface:/ { seat = /wl_seat/ }
                seat && /capabilities:/ { $1 = ""; print "KIOSK_SEAT " backend $0 }
            ' "$profile/wayland.info"
            cat "$profile/kiosk.log"
            exit 0
        fi
        sleep 0.1
    done
    cat "$profile/kiosk.log" >&2
    exit 1
fi

if [ "$1" = session ]; then
    test "$(id -u)" != 0
    test -S "$XDG_RUNTIME_DIR/$WAYLAND_DISPLAY"
    export CROSSBIND_APP_CONSOLE=1 WEBKIT_DISABLE_COMPOSITING_MODE=1
    log=$profile/kiosk.log
    . "$autostart" >"$log" 2>&1
    pid=$!
    trap 'kill "$pid" 2>/dev/null || true' EXIT
    for _ in $(seq 1 200); do
        kill -0 "$pid" 2>/dev/null || break
        if grep -q '^KIOSK_READY ' "$log"; then
            cat "$log"
            exit 0
        fi
        sleep 0.1
    done
    cat "$log" >&2
    exit 1
fi

test "$1" = install
test "$(dpkg --print-architecture)" = arm64
test "$(uname -m)" = aarch64
app=$(dpkg-deb -f /kiosk.deb Package)
test ! -e "/usr/bin/$app"
install -d -m 700 -o nobody -g nogroup "$profile" "$profile/runtime" "$profile/.config" "$profile/.config/labwc"
cat >"$autostart"
chown nobody:nogroup "$autostart"
saved=$(sha256sum "$autostart")
unset DISPLAY WAYLAND_DISPLAY
if [ -f /labwc.tar ]; then
    mkdir /labwc-packages
    tar -xf /labwc.tar -C /labwc-packages
    dpkg -i /labwc-packages/*.deb >/dev/null
    dpkg-query -W labwc libwlroots-0.18 wayland-utils
fi
for package in /kiosk.deb /update.deb; do
    test -f "$package" || continue
    test "$(dpkg-deb -f "$package" Package)" = "$app"
    version=$(dpkg-deb -f "$package" Version)
    if [ "$package" = /update.deb ]; then
        old=$(dpkg-query -W -f='${Version}' "$app")
        dpkg --compare-versions "$version" gt "$old"
        # update.mjs gives each program a different filename. The old asset must disappear.
        programs=/usr/lib/$app/resources/page/program
        test -f "$programs/$old.js"
    fi
    dpkg -i "$package"
    if [ "$package" = /update.deb ]; then
        test ! -e "$programs/$old.js"
        test -f "$programs/$version.js"
    fi
    test "$(dpkg-query -W -f='${Status} ${Architecture} ${Version}' "$app")" = "install ok installed arm64 $version"
    test -x "/usr/bin/$app"
    test "$saved" = "$(sha256sum "$autostart")"
    dpkg-query -W libwebkit2gtk-4.1-0 libgtk-3-0t64 weston "$app"

    # Use only private sockets and virtual backends inside this container. No input events are sent.
    if [ -f /labwc.tar ]; then
        for backend in headless x11; do
            rm -f "$profile/started" "$profile/kiosk.log"
            set --
            if [ "$backend" = x11 ]; then
                set -- xvfb-run -a -s "-screen 0 1280x720x24 -nolisten tcp"
            fi
            runuser -u nobody -- env HOME="$profile" XDG_RUNTIME_DIR="$profile/runtime" \
                WLR_BACKENDS="$backend" WLR_RENDERER=pixman CROSSBIND_APP_CONSOLE=1 WEBKIT_DISABLE_COMPOSITING_MODE=1 \
                timeout -k 3 35 dbus-run-session -- "$@" labwc -S 'sh /wayland.sh monitor'
        done
        continue
    fi
    runuser -u nobody -- env HOME="$profile" XDG_RUNTIME_DIR="$profile/runtime" \
        timeout -k 3 35 dbus-run-session -- weston --backend=headless --renderer=pixman \
        --width=1280 --height=720 --idle-time=0 --no-config --log="$profile/weston.log" -- \
        sh /wayland.sh session || { cat "$profile/weston.log" >&2; exit 1; }
done

dpkg --remove "$app"
test ! -L "/usr/bin/$app"
test ! -e "/usr/bin/$app"
test ! -e "/usr/lib/$app"
test ! -e "/usr/share/applications/$app.desktop"
test "$saved" = "$(sha256sum "$autostart")"
echo 'KIOSK_REMOVED profile preserved'
