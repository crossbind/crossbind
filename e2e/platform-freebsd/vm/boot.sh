#!/bin/sh
set -eu
# Retain the volume label (the kernel's root device) and recreate the installer CD's boot record.
image=${1:-/boot.iso}
scripts=${2:-/scripts}
guest_usr=${3:-/usr-guest}
payload=${4:-/probe}
work=${5:-/tmp}
if [ "$#" -eq 5 ]; then
    # The pinned 14.4 amd64 bootonly CD has its 2 MiB EFI system partition at LBA 20.
    dd if="$image" of="$work/efi.img" bs=2048 skip=20 count=1024
    set -- -map "$work/efi.img" /boot/efi.img -boot_image any efi_path=/boot/efi.img
    firmware=$FREEBSD_VM_OVMF
else
    set -- -boot_image any bin_path=/boot/cdboot -boot_image any emul_type=no_emulation -boot_image any load_size=2048
    firmware=
fi
xorriso -abort_on FAILURE -report_about WARNING -indev "$image" -outdev "$work/check.iso" \
    -map "$scripts/rc" /etc/rc -map "$scripts/loader.conf" /boot/loader.conf \
    -map "$guest_usr" /usr -map "$payload" /probe -uid 0 -gid 0 "$@" -commit -end
limit=300
memory=1300
cpus=2
if [ -f "$payload/sources.tar" ]; then
    # Clang optimizes the Node-API runtime in software emulation on arm64 hosts.
    limit=2700
    memory=1900
    # crossbind reserves one core. Allow two parallel Clang jobs during the native build.
    if [ -z "$firmware" ]; then cpus=3; fi
fi
set --
if [ -n "$firmware" ]; then set -- -L "$(dirname "$firmware")" -bios "$firmware"; fi
exec timeout "$limit" qemu-system-x86_64 "$@" -accel tcg -cpu max -smp "$cpus" -m "$memory" -no-reboot \
    -machine pc -monitor none -boot d -cdrom "$work/check.iso" -nic none -display none -serial stdio
