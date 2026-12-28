"""After export.mjs --release, build and check device APKs offline. Accepts a bundletool device spec."""
import argparse
import json
import os
import re
import struct
from hashlib import sha256
from pathlib import Path
from subprocess import check_output
from tempfile import mkdtemp
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
BUNDLE = DIST / "game/dist/godot-probe.android.aab"
KEY = DIST / "test-only.p12"
ABIS = {"arm64-v8a": ("arm64", 183), "x86_64": ("x86_64", 62)}


def digest(archive, name):
    result = sha256()
    with archive.open(name) as entry:
        for block in iter(lambda: entry.read(1024 * 1024), b""):
            result.update(block)
    return result.digest()


def check_elf(archive, name, machine):
    with archive.open(name) as stream:
        header = stream.read(64)
        assert header[:6] == b"\x7fELF\x02\x01"  # ELF64, little endian
        assert struct.unpack_from("<HH", header, 16) == (3, machine)  # ET_DYN and e_machine
        stream.seek(struct.unpack_from("<Q", header, 32)[0])
        size, count = struct.unpack_from("<HH", header, 54)
        assert size == 56
        segments = [struct.unpack("<IIQQQQQQ", stream.read(size)) for _ in range(count)]
        loads = [entry for entry in segments if entry[0] == 1]
        assert loads and all(p[7] >= 16384 and (p[2] - p[3]) % 16384 == 0 for p in loads), name


def check_splits(apks, device, abi, tools, signing, certificate):
    arch, machine = ABIS[abi]
    expected = {
        "assets/main.gdc", "assets/_cl_", "assets/.godot/extension_list.cfg",
        "assets/addons/crossbind/bin/crossbind.gdextension", "assets/addons/crossbind/bin/data/probe.txt",
        f"lib/{abi}/libcrossbind.android.release.{arch}.so", f"lib/{abi}/libgodot_android.so", f"lib/{abi}/libc++_shared.so",
    }
    seen = set()
    names = set()
    with ZipFile(BUNDLE) as bundle:
        for apk in apks:
            check_output([tools / "zipalign", "-c", "-P", "16", "4", apk])
            signature = check_output([*signing, "verify", "--verbose", "--print-certs", apk], text=True)
            # Build Tools 37 identifies the verified signer by scheme, earlier versions by index.
            assert re.search(r"^Number of signers: 1$", signature, re.MULTILINE), apk
            signers = re.findall(r"^(?:Signer #1|V[23](?:\.\d+)? Signer:) certificate SHA-256 digest: ([0-9a-f]{64})$",
                                 signature, re.MULTILINE)
            assert signers == [certificate], (apk, signers, certificate)
            assert re.search(r"Verified using v[23] scheme .*: true", signature), apk
            info = check_output([tools / "aapt2", "dump", "badging", apk], text=True)
            assert "package: name='dev.crossbind.godotprobe' versionCode='1'" in info, apk
            # bundletool may raise the minimum for a device-specific variant, for example to API 32 on API 35.
            minimum = int(re.search(r"minSdkVersion:'(\d+)'", info)[1])
            assert 24 <= minimum <= device["sdkVersion"], apk
            split = re.search(r" split='([^']+)'", info)
            name = split[1] if split else "base"
            assert name not in names
            names.add(name)
            with ZipFile(apk) as archive:
                entries = set(archive.namelist())
                assert len(entries) == len(archive.infolist()), apk
                assert not any(path.endswith((".keystore", ".jks", ".p12", ".pfx")) for path in entries)
                if name == "base":
                    assert "compileSdkVersion='36'" in info and "targetSdkVersion:'36'" in info, apk
                    assert "application-debuggable" not in info, apk
                    assert "classes.dex" in entries and b"--headless" in archive.read("assets/_cl_")
                    assert archive.read("assets/addons/crossbind/bin/data/probe.txt").strip() == b"42"
                for path in entries:
                    if path.startswith("lib/"):
                        assert path.startswith(f"lib/{abi}/") and name == "config." + abi.replace("-", "_"), path
                        check_elf(archive, path, machine)
                    if path in expected:
                        assert path not in seen and digest(archive, path) == digest(bundle, "base/" + path), path
                        seen.add(path)
            print(name, "minSdk", minimum, apk.stat().st_size, sha256(apk.read_bytes()).hexdigest(), apk)
    assert seen == expected, expected - seen
    assert "base" in names and len(names) > 1
    if device["screenDensity"] == 420 and device["supportedLocales"] == ["en-US"]:
        assert {"config.xxhdpi", "config.en"} <= names


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("spec", type=Path, help="Device JSON from bundletool get-device-spec or devices/")
    parser.add_argument("--apks", type=Path, help="Recheck an existing .apks archive for the same device")
    args = parser.parse_args()
    device = json.loads(args.spec.read_text(encoding="utf8"))
    abi = next((value for value in device["supportedAbis"] if value in ABIS), None)
    if not abi:
        parser.error("The test bundle supports arm64-v8a and x86_64.")
    sdk = Path(os.environ["ANDROID_HOME"]) / "build-tools"
    versions = [p for p in sdk.iterdir() if re.fullmatch(r"\d+\.\d+\.\d+", p.name)]
    tools = max(versions, key=lambda p: tuple(map(int, p.name.split("."))))
    signing = ["java", "-jar", tools / "lib/apksigner.jar"]
    bundletool = ["java", "-cp", os.environ["BUNDLETOOL_CLASSPATH"], "com.android.tools.build.bundletool.BundleToolMain"]
    # These are the public fixture credentials from export.mjs. Never fall back to a machine key.
    credentials = ["-keystore", KEY, "-storepass", "android"]
    check_output(["jarsigner", "-verify", "-strict", *credentials, BUNDLE, "probe"])
    certificate = sha256(check_output(["keytool", "-exportcert", *credentials, "-alias", "probe"])).hexdigest()
    work = Path(mkdtemp(dir=DIST, prefix=f"splits-{abi}-"))
    archive = args.apks or work / "game.apks"
    if not args.apks:
        check_output([*bundletool, "build-apks", f"--bundle={BUNDLE}", f"--output={archive}",
                      f"--device-spec={args.spec}", f"--aapt2={tools / 'aapt2'}", "--max-threads=2",
                      f"--ks={KEY}", "--ks-key-alias=probe", "--ks-pass=pass:android", "--key-pass=pass:android"])
    directory = work / "apk"
    check_output([*bundletool, "extract-apks", f"--apks={archive}", f"--device-spec={args.spec}", f"--output-dir={directory}"])
    print(f"{abi} API {device['sdkVersion']}, certificate {certificate}, set {archive}")
    check_splits(sorted(directory.glob("*.apk")), device, abi, tools, signing, certificate)


if __name__ == "__main__":
    main()
