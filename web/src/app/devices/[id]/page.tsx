
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Host = {
  id: string;
  hostname: string;
  platform: string;
  os: string;
  serial: string;
  employee: string;
  status: string;
  lastSeen: string | null;
  details?: Record<string, unknown>;
};

type ApiResponse = {
  devices?: Host[];
  error?: string;
};

const navigation = [
  { name: "Overview", href: "/" },
  { name: "Devices", href: "/devices" },
  { name: "Employees", href: "/employees" },
  { name: "Software", href: "/software" },
  { name: "Compliance", href: "/compliance" },
  { name: "Assets", href: "/assets" },
  { name: "Settings", href: "/settings" },
];

const sectionTitles: Record<string, string> = {
  device: "Device Information",
  hardware: "Hardware",
  operating_system: "Operating System",
  storage: "Storage",
  battery: "Battery",
  network: "Network",
  security: "Security",
  applications: "Installed Applications",
  collector: "Collection Information",
};

function formatLabel(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Unavailable";
  }

  if (typeof value === "boolean") {
    return value ? "Enabled" : "Disabled";
  }

  if (Array.isArray(value)) {
    return `${value.length} items`;
  }

  if (typeof value === "object") {
    return "Details available below";
  }

  return String(value);
}

function DetailFields({ data }: { data: Record<string, unknown> }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(data)
        .filter(([, value]) => {
          return (
            value !== null &&
            value !== undefined &&
            typeof value !== "object"
          );
        })
        .map(([key, value]) => (
          <div key={key} className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase text-slate-400">
              {formatLabel(key)}
            </p>
            <p className="mt-2 break-words text-sm font-medium text-slate-800">
              {formatValue(value)}
            </p>
          </div>
        ))}
    </div>
  );
}

function DataSection({
  title,
  data,
}: {
  title: string;
  data: unknown;
}) {
  if (data === null || data === undefined) return null;

  if (Array.isArray(data)) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          {title}
        </h3>

        {data.length === 0 ? (
          <p className="text-sm text-slate-500">No information collected.</p>
        ) : (
          <div className="space-y-3">
            {data.map((item, index) => (
              <div
                key={index}
                className="rounded-lg bg-slate-50 p-4"
              >
                {typeof item === "object" && item !== null ? (
                  <DetailFields
                    data={item as Record<string, unknown>}
                  />
                ) : (
                  <p className="break-words text-sm text-slate-700">
                    {String(item)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }

  if (typeof data === "object") {
    const record = data as Record<string, unknown>;

    const nestedEntries = Object.entries(record).filter(
      ([, value]) => value !== null && typeof value === "object"
    );

    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          {title}
        </h3>

        <DetailFields data={record} />

        {nestedEntries.map(([key, value]) => (
          <div key={key} className="mt-6">
            <h4 className="mb-3 text-sm font-semibold text-slate-700">
              {formatLabel(key)}
            </h4>

            <DataSection title="" data={value} />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm text-slate-700">{formatValue(data)}</p>
    </section>
  );
}

export default function HostDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [hostId, setHostId] = useState("");
  const [host, setHost] = useState<Host | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    params.then(({ id }) => {
      if (active) setHostId(id);
    });

    return () => {
      active = false;
    };
  }, [params]);

  useEffect(() => {
    if (!hostId) return;

    let active = true;

    async function loadDevice() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/devices", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to retrieve device information.");
        }

        const data: ApiResponse = await response.json();

        const selectedHost = (data.devices || []).find(
          (device) => device.id === hostId
        );

        if (active) {
          setHost(selectedHost || null);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading this device."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDevice();

    return () => {
      active = false;
    };
  }, [hostId]);

  const details = host?.details || {};

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      {/* SIDEBAR */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0 md:p-6">
        <div className="mb-8">
          <Link href="/">
            <h1 className="text-2xl font-bold tracking-wide">NexFleet</h1>
          </Link>

          <p className="mt-1 text-xs tracking-widest text-slate-400">
            ENDPOINT MANAGEMENT
          </p>
        </div>

        <nav className="flex gap-2 overflow-x-auto md:block md:space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block shrink-0 rounded-lg px-4 py-3 text-sm ${
                item.href === "/devices"
                  ? "bg-blue-600 font-medium text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-10 hidden rounded-xl bg-slate-900 p-4 md:block">
          <p className="text-xs text-slate-400">PLATFORM VERSION</p>
          <p className="mt-2 text-sm font-semibold">NexFleet V0.6</p>
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/devices" className="hover:text-blue-600">
            Devices
          </Link>
          <span>/</span>
          <span className="text-slate-800">Device Details</span>
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-sm text-slate-500">
              Loading device information...
            </p>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-8">
            <h2 className="font-semibold text-red-600">
              Unable to load device
            </h2>
            <p className="mt-2 text-sm text-slate-500">{error}</p>
            <Link
              href="/devices"
              className="mt-5 inline-block text-sm font-medium text-blue-600"
            >
              Back to Devices
            </Link>
          </div>
        ) : !host ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Device not found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              This device ID does not exist in the current device collection.
            </p>
            <Link
              href="/devices"
              className="mt-5 inline-block text-sm font-medium text-blue-600"
            >
              Back to Devices
            </Link>
          </div>
        ) : (
          <>
            {/* DEVICE HEADER */}
            <header className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">DEVICE DETAILS</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {host.hostname}
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {host.platform} · {host.os}
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  {host.status}
                </span>
              </div>
            </header>

            {/* OVERVIEW */}
            <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">
                Endpoint overview
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Hostname", host.hostname],
                  ["Platform", host.platform],
                  ["Operating System", host.os],
                  ["Serial Number", host.serial || "Unavailable"],
                  ["Assigned Employee", host.employee],
                  [
                    "Last Collection",
                    host.lastSeen
                      ? new Date(host.lastSeen).toLocaleString()
                      : "Unavailable",
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg bg-slate-50 p-4">
                    <p className="text-xs font-medium uppercase text-slate-400">
                      {label}
                    </p>
                    <p className="mt-2 break-words text-sm font-medium text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* COLLECTED DEVICE DATA */}
            <section>
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Collected endpoint information
              </h3>

              <div className="space-y-5">
                {Object.entries(details).map(([key, value]) => (
                  <DataSection
                    key={key}
                    title={
                      sectionTitles[key] || formatLabel(key)
                    }
                    data={value}
                  />
                ))}
              </div>

              {Object.keys(details).length === 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                  <p className="text-sm text-slate-500">
                    No additional device details were returned by the collector.
                  </p>
                </div>
              )}
            </section>
          </>
        )}

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}
