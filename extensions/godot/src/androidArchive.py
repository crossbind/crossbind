"""Convert the unsigned Godot export to a base module and verify the files shipped to each ABI."""
import json
from hashlib import sha256
from pathlib import Path
from subprocess import run
from sys import argv
from zipfile import ZipFile


def resource(name):
    return name in ("AndroidManifest.xml", "resources.arsc") or name.startswith("res/")


def module_name(name):
    if name.startswith("classes") and name.endswith(".dex"):
        return "dex/" + name
    if name.startswith(("lib/", "assets/")):
        return name
    return "root/" + name


def restore_icon(apk, template):
    # Godot 4.6.1 omits this unused template entry but its resource table still references it.
    themed = "res/mipmap-anydpi-v26/themed_icon.xml"
    with ZipFile(apk, "a") as archive, ZipFile(template) as stock:
        names = archive.namelist()
        for name in names:
            if name.startswith("/") or "\\" in name or ".." in name.split("/"):
                raise ValueError("Unsafe Android archive path")
            if name.lower().endswith((".p12", ".pfx", ".keystore", ".jks")):
                raise ValueError("Android archive contains a keystore; exclude it from the Godot project")
        if themed not in archive.namelist() and themed in stock.namelist():
            archive.writestr(themed, stock.read(themed))


def build_module(apk, aapt2, work):
    # aapt2 only converts the resource table, XML and manifest. Leave native code, assets and DEX untouched.
    binary = work / "resources.apk"
    proto = work / "proto.apk"
    with ZipFile(apk) as source, ZipFile(binary, "w") as resources:
        for name in source.namelist():
            if resource(name):
                resources.writestr(name, source.read(name))
    run([aapt2, "convert", "--output-format", "proto", "-o", proto, binary], check=True)
    with ZipFile(apk) as source, ZipFile(proto) as converted, ZipFile(work / "base.zip", "w") as module:
        for name in converted.namelist():
            destination = "manifest/AndroidManifest.xml" if name == "AndroidManifest.xml" else name
            module.writestr(destination, converted.read(name))
        for name in source.namelist():
            if not resource(name) and not name.endswith("/"):
                module.writestr(module_name(name), source.read(name))


def verify(file, expected, prefix):
    plan = json.loads(expected.read_text(encoding="utf8"))
    with ZipFile(file) as archive:
        names = archive.namelist()
        if len(names) != len(set(names)):
            raise ValueError("Godot Android export contains duplicate entries")
        engines = {name.split("/")[-2] for name in names if name.endswith("/libgodot_android.so")}
        if engines != set(plan["abis"]):
            raise ValueError(f"Unexpected Godot Android ABIs: {sorted(engines)}")
        if plan["extension"]:
            listing = archive.read(prefix + "assets/" + plan["dataFolder"] + "/extension_list.cfg")
            if plan["extension"] not in listing.decode("utf8").splitlines():
                raise ValueError("Godot Android export does not load crossbind.gdextension")
        for name, digest in plan["files"].items():
            match = sha256()
            with archive.open(prefix + name) as entry:
                for block in iter(lambda: entry.read(1024 * 1024), b""):
                    match.update(block)
            if match.hexdigest() != digest:
                raise ValueError(f"Godot Android export changed {name}")


if __name__ == "__main__":
    if argv[1] == "verify":
        verify(Path(argv[2]), Path(argv[3]), "base/" if argv[2].endswith(".aab") else "")
    elif argv[1] == "prepare":
        restore_icon(Path(argv[2]), Path(argv[3]))
    elif argv[1] == "bundle":
        build_module(*map(Path, argv[2:]))
    else:
        raise ValueError("Expected prepare, bundle or verify")
