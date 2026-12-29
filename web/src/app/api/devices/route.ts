
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { createHash } from "crypto";

export async function GET() {
  try {
    const outputDirectory = path.resolve(
      process.cwd(),
      "../scripts/device-collector/output"
    );

    if (!fs.existsSync(outputDirectory)) {
      return NextResponse.json({
        devices: [],
        count: 0,
        message: "No device collection found.",
      });
    }

    const files = fs
      .readdirSync(outputDirectory)
      .filter(
        (file) =>
          file.startsWith("mac-device-") &&
          file.endsWith(".json")
      )
      .map((file) => ({
        name: file,
        modified: fs.statSync(
          path.join(outputDirectory, file)
        ).mtimeMs,
      }))
      .sort((a, b) => b.modified - a.modified);

    if (files.length === 0) {
      return NextResponse.json({
        devices: [],
        count: 0,
        message: "No collected devices found.",
      });
    }

    const latestFile = path.join(
      outputDirectory,
      files[0].name
    );

    const rawData = fs.readFileSync(
      latestFile,
      "utf-8"
    );

    const deviceData = JSON.parse(rawData);

    const identity =
      deviceData.device?.serial_number ||
      deviceData.device?.hostname ||
      files[0].name;

    const id = createHash("sha256")
      .update(identity)
      .digest("hex")
      .slice(0, 16);

    const device = {
      id,
      hostname:
        deviceData.device?.hostname || "Unknown",
      platform: "macOS",
      os: [
        deviceData.operating_system?.name,
        deviceData.operating_system?.version,
      ].filter(Boolean).join(" "),
      serial:
        deviceData.device?.serial_number || "",
      employee: "Unassigned",
      status: "Discovered",
      lastSeen:
        deviceData.collector?.collected_at || null,
      details: deviceData,
    };

    return NextResponse.json({
      devices: [device],
      count: 1,
    });

  } catch (error) {
    console.error("NexFleet device API error:", error);

    return NextResponse.json(
      { error: "Unable to read device collection." },
      { status: 500 }
    );
  }
}
