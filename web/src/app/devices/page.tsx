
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
};

type ApiResponse = {
  devices?: Host[];
  count?: number;
  message?: string;
  error?: string;
};

type ColumnKey =
  | "hostname"
  | "platform"
  | "os"
  | "serial"
  | "employee"
  | "status"
  | "lastSeen";

const columns: { key: ColumnKey; label: string }[] = [
  { key: "hostname", label: "Hostname" },
  { key: "platform", label: "Platform" },
  { key: "os", label: "Operating System" },
  { key: "serial", label: "Serial Number" },
  { key: "employee", label: "Assigned Employee" },
  { key: "status", label: "Status" },
  { key: "lastSeen", label: "Last Seen" },
];

const navigation = [
  { name: "Overview", href: "/" },
  { name: "Devices", href: "/devices" },
  { name: "Employees", href: "/employees" },
  { name: "Software", href: "/software" },
  { name: "Compliance", href: "/compliance" },
  { name: "Assets", href: "/assets" },
  { name: "Settings", href: "/settings" },
];

function formatLastSeen(value: string | null) {
  if (!value) return "Unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
}

export default function DevicesPage() {
  const [hosts, setHosts] = useState<Host[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("All platforms");
  const [status, setStatus] = useState("All statuses");

  const [selectedColumns, setSelectedColumns] = useState<ColumnKey[]>(
    columns.map((column) => column.key)
  );

  const [columnsOpen, setColumnsOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDevices() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/devices", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load devices from NexFleet API.");
        }

        const data: ApiResponse = await response.json();

        if (active) {
          setHosts(Array.isArray(data.devices) ? data.devices : []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading devices."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDevices();

    return () => {
      active = false;
    };
  }, []);

  const hasFilters =
    search !== "" ||
    platform !== "All platforms" ||
    status !== "All statuses";

  const visibleColumns = columns.filter((column) =>
    selectedColumns.includes(column.key)
  );

  const filteredHosts = hosts.filter((host) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      host.hostname,
      host.platform,
      host.os,
      host.serial,
      host.employee,
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(searchText)
    );

    const matchesPlatform =
      platform === "All platforms" || host.platform === platform;

    const matchesStatus =
      status === "All statuses" ||
      host.status.toLowerCase() === status.toLowerCase();

    return matchesSearch && matchesPlatform && matchesStatus;
  });

  function clearFilters() {
    setSearch("");
    setPlatform("All platforms");
    setStatus("All statuses");
  }

  function toggleColumn(key: ColumnKey) {
    setSelectedColumns((current) => {
      if (current.includes(key)) {
        if (current.length === 1) return current;
        return current.filter((column) => column !== key);
      }

      return [...current, key];
    });
  }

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
        <header className="mb-8">
          <p className="text-sm text-slate-500">Home / Devices</p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Hosts</h2>
              <p className="mt-2 text-sm text-slate-500">
                View, search and manage discovered endpoints.
              </p>
            </div>

            <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
              {hosts.length} devices found
            </span>
          </div>
        </header>

        {/* HOST INVENTORY */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Host inventory
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter your organization's endpoints.
            </p>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:flex-wrap md:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search hostname, serial number..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:min-w-64"
            />

            <select
              value={platform}
              onChange={(event) => setPlatform(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option>All platforms</option>
              <option>macOS</option>
              <option>Windows</option>
              <option>Android</option>
              <option>iOS</option>
              <option>Linux</option>
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option>All statuses</option>
              <option>Discovered</option>
              <option>Online</option>
              <option>Offline</option>
            </select>

            {/* COLUMN SELECTOR */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setColumnsOpen(!columnsOpen)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 md:w-auto"
              >
                Columns ⚙
              </button>

              {columnsOpen && (
                <div className="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-800">
                      Visible columns
                    </p>

                    <button
                      type="button"
                      onClick={() => setColumnsOpen(false)}
                      className="text-sm text-slate-400 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-3">
                    {columns.map((column) => (
                      <label
                        key={column.key}
                        className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                      >
                        <input
                          type="checkbox"
                          checked={selectedColumns.includes(column.key)}
                          disabled={
                            selectedColumns.includes(column.key) &&
                            selectedColumns.length === 1
                          }
                          onChange={() => toggleColumn(column.key)}
                          className="h-4 w-4 accent-blue-600"
                        />
                        {column.label}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* HOST TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  {visibleColumns.map((column) => (
                    <th
                      key={column.key}
                      className="whitespace-nowrap px-6 py-4"
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={visibleColumns.length}
                      className="px-6 py-16 text-center text-sm text-slate-500"
                    >
                      Loading discovered devices...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={visibleColumns.length}
                      className="px-6 py-16 text-center"
                    >
                      <p className="font-medium text-red-600">
                        Unable to load devices
                      </p>
                      <p className="mt-2 text-sm text-slate-500">{error}</p>
                    </td>
                  </tr>
                ) : filteredHosts.length > 0 ? (
                  filteredHosts.map((host) => (
                    <tr
                      key={host.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      {visibleColumns.map((column) => (
                        <td
                          key={column.key}
                          className="whitespace-nowrap px-6 py-4"
                        >
                          {column.key === "hostname" ? (
                            <Link
                              href={`/devices/${host.id}`}
                              className="font-medium text-blue-600 hover:underline"
                            >
                              {host.hostname}
                            </Link>
                          ) : column.key === "lastSeen" ? (
                            formatLastSeen(host.lastSeen)
                          ) : column.key === "status" ? (
                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                              {host.status}
                            </span>
                          ) : (
                            String(host[column.key] ?? "—")
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={visibleColumns.length}
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                          💻
                        </div>

                        <h3 className="font-semibold text-slate-800">
                          {hosts.length === 0
                            ? "No devices discovered yet"
                            : "No matching devices"}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {hosts.length === 0
                            ? "Once an endpoint is collected, its hardware and operating system information will appear here."
                            : "No discovered devices match your current search or filters."}
                        </p>

                        {hasFilters && hosts.length > 0 && (
                          <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                          >
                            Clear search and filters
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-200 px-6 py-4">
            <p className="text-xs text-slate-400">
              Device information is loaded from the local NexFleet collector API.
            </p>
          </div>
        </section>

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}
