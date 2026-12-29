
#!/bin/bash

# NexFleet - macOS Device Collector
# Version: 0.2.0
# Read-only collector. Saves device information locally as JSON.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUTPUT_DIR="$SCRIPT_DIR/output"

mkdir -p "$OUTPUT_DIR"

TIMESTAMP="$(date +"%Y%m%d-%H%M%S")"
OUTPUT_FILE="$OUTPUT_DIR/mac-device-$TIMESTAMP.json"

if ! command -v python3 >/dev/null 2>&1; then
    echo "ERROR: Python 3 is required but was not found."
    exit 1
fi

python3 - "$OUTPUT_FILE" <<'PY'
import json
import os
import re
import subprocess
import sys
import plistlib
import shutil
import socket
from datetime import datetime, timezone

output_file = sys.argv[1]


def run_command(command):
    """Run a command safely and return its output."""
    try:
        result = subprocess.run(
            command,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=False,
            timeout=30
        )
        return result.stdout.decode("utf-8", errors="replace").strip()
    except Exception:
        return ""


def parse_ioreg_serial():
    """Extract serial number without passing binary output through awk."""
    try:
        result = subprocess.run(
            ["ioreg", "-rd1", "-c", "IOPlatformExpertDevice"],
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            timeout=15
        )

        output = result.stdout.decode("utf-8", errors="ignore")

        match = re.search(
            r'"IOPlatformSerialNumber"\s*=\s*"([^"]+)"',
            output
        )

        return match.group(1) if match else None

    except Exception:
        return None


def get_hardware_details():
    output = run_command([
        "system_profiler",
        "SPHardwareDataType"
    ])

    details = {}

    for line in output.splitlines():
        if ":" not in line:
            continue

        key, value = line.split(":", 1)
        details[key.strip()] = value.strip()

    return details


def get_battery():
    output = run_command([
        "system_profiler",
        "SPPowerDataType",
        "-json"
    ])

    try:
        return json.loads(output)
    except (json.JSONDecodeError, TypeError):
        return None


def get_storage():
    try:
        usage = shutil.disk_usage("/")
        gb = 1024 ** 3

        return {
            "total_gb": round(usage.total / gb, 2),
            "used_gb": round(usage.used / gb, 2),
            "available_gb": round(usage.free / gb, 2)
        }
    except Exception:
        return None


def get_network():
    interface = run_command([
        "route", "-n", "get", "default"
    ])

    match = re.search(r"interface:\s*(\S+)", interface)
    interface_name = match.group(1) if match else None

    ip_address = None
    mac_address = None

    if interface_name:
        ip_address = run_command([
            "ipconfig", "getifaddr", interface_name
        ]) or None

        interface_output = run_command([
            "ifconfig", interface_name
        ])

        mac_match = re.search(
            r"ether\s+([0-9a-fA-F:]+)",
            interface_output
        )

        if mac_match:
            mac_address = mac_match.group(1)

    return {
        "primary_interface": interface_name,
        "primary_ip": ip_address,
        "primary_mac": mac_address
    }


def get_installed_applications():
    applications = []

    search_locations = [
        "/Applications",
        os.path.expanduser("~/Applications")
    ]

    for base_path in search_locations:
        if not os.path.isdir(base_path):
            continue

        for root, dirs, files in os.walk(base_path):
            app_dirs = [
                directory for directory in dirs
                if directory.endswith(".app")
            ]

            for app in app_dirs:
                app_path = os.path.join(root, app)
                plist_path = os.path.join(
                    app_path, "Contents", "Info.plist"
                )

                try:
                    with open(plist_path, "rb") as file:
                        info = plistlib.load(file)

                    applications.append({
                        "name": (
                            info.get("CFBundleDisplayName")
                            or info.get("CFBundleName")
                            or app
                        ),
                        "version": info.get(
                            "CFBundleShortVersionString"
                        ),
                        "bundle_id": info.get(
                            "CFBundleIdentifier"
                        )
                    })

                except Exception:
                    pass

                # Do not scan inside an application bundle.
                dirs.remove(app)

    return applications


print("NexFleet: Collecting macOS device information...")

hardware = get_hardware_details()

os_name = run_command(["sw_vers", "-productName"])
os_version = run_command(["sw_vers", "-productVersion"])
os_build = run_command(["sw_vers", "-buildVersion"])

memory_bytes = run_command(["sysctl", "-n", "hw.memsize"])
cpu_cores = run_command(["sysctl", "-n", "hw.ncpu"])

try:
    memory_gb = round(int(memory_bytes) / (1024 ** 3), 2)
except (ValueError, TypeError):
    memory_gb = None

try:
    cpu_cores = int(cpu_cores)
except (ValueError, TypeError):
    cpu_cores = None

filevault = run_command(["fdesetup", "status"])

firewall = run_command([
    "/usr/libexec/ApplicationFirewall/socketfilterfw",
    "--getglobalstate"
])

boot_time = run_command(["sysctl", "-n", "kern.boottime"])

data = {
    "collector": {
        "name": "NexFleet macOS Collector",
        "version": "0.2.0",
        "collected_at": datetime.now(
            timezone.utc
        ).isoformat()
    },

    "device": {
        "hostname": (
            run_command(["scutil", "--get", "ComputerName"])
            or socket.gethostname()
        ),
        "serial_number": parse_ioreg_serial(),
        "model_name": hardware.get("Model Name"),
        "model_identifier": hardware.get("Model Identifier"),
        "model_number": hardware.get("Model Number"),
        "chip": hardware.get("Chip"),
        "architecture": run_command(["uname", "-m"])
    },

    "operating_system": {
        "name": os_name or None,
        "version": os_version or None,
        "build": os_build or None
    },

    "hardware": {
        "cpu_cores": cpu_cores,
        "memory_gb": memory_gb
    },

    "storage": get_storage(),

    "battery": get_battery(),

    "network": get_network(),

    "security": {
        "filevault": filevault or None,
        "firewall": firewall or None
    },

    "system": {
        "uptime": run_command(["uptime"]) or None,
        "boot_time": boot_time or None
    },

    "applications": get_installed_applications()
}

with open(output_file, "w", encoding="utf-8") as file:
    json.dump(data, file, indent=2, ensure_ascii=False)

print("\nNexFleet device collection completed.")
print("Output:", output_file)
print("Applications collected:", len(data["applications"]))
print("Device model:", data["device"]["model_name"] or "Unavailable")
print("macOS version:", data["operating_system"]["version"] or "Unavailable")
print("\nCollection finished successfully.")
PY
python3 -c '
import json, glob
f = sorted(glob.glob("scripts/device-collector/output/*.json"))[-1]
d = json.load(open(f))
print("DEVICE:", {k:v for k,v in d["device"].items() if k != "serial_number"})
print("OS:", d["operating_system"])
print("HARDWARE:", d["hardware"])
print("STORAGE:", d["storage"])
print("APPLICATION COUNT:", len(d["applications"]))
print("BATTERY DATA AVAILABLE:", bool(d["battery"]))
print("SECURITY:", d["security"])
