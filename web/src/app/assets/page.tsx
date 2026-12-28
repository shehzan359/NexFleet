
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getAssets,
  ASSET_STATUSES,
  type Asset,
} from "@/lib/assets";

const navigation = [
  { name: "Overview", href: "/" },
  { name: "Devices", href: "/devices" },
  { name: "Employees", href: "/employees" },
  { name: "Software", href: "/software" },
  { name: "Compliance", href: "/compliance" },
  { name: "Assets", href: "/assets" },
  { name: "Settings", href: "/settings" },
];

function getWarrantyStatus(expiryDate: string): string {
  if (!expiryDate) return "Not Recorded";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${expiryDate}T00:00:00`);

  if (Number.isNaN(expiry.getTime())) return "Not Recorded";

  const difference = Math.ceil(
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (difference < 0) return "Expired";
  if (difference <= 30) return "Expiring Soon";

  return "Active";
}

function getWarrantyStyle(status: string): string {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-700";
    case "Expiring Soon":
      return "bg-amber-100 text-amber-700";
    case "Expired":
      return "bg-red-100 text-red-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function getAssetStatusStyle(status: string): string {
  switch (status) {
    case "Assigned":
      return "bg-blue-100 text-blue-700";
    case "Stock":
      return "bg-green-100 text-green-700";
    case "Legal Hold":
      return "bg-purple-100 text-purple-700";
    case "Retired":
      return "bg-slate-200 text-slate-700";
    case "Repairable":
      return "bg-amber-100 text-amber-700";
    case "Damaged":
      return "bg-red-100 text-red-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All statuses");

  useEffect(() => {
    setAssets(getAssets());
  }, []);

  const filteredAssets = assets.filter((asset) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      asset.id,
      asset.name,
      asset.serialNumber,
      asset.manufacturer,
      asset.model,
      asset.assignedTo,
    ].some((value) => value.toLowerCase().includes(searchText));

    const matchesCategory =
      category === "All categories" || asset.category === category;

    const matchesStatus =
      status === "All statuses" || asset.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const hasFilters =
    search !== "" ||
    category !== "All categories" ||
    status !== "All statuses";

  const clearFilters = () => {
    setSearch("");
    setCategory("All categories");
    setStatus("All statuses");
  };

  const statusCounts = ASSET_STATUSES.map((assetStatus) => ({
    label: assetStatus,
    value: assets.filter((asset) => asset.status === assetStatus).length,
  }));

  const expiringCount = assets.filter(
    (asset) => getWarrantyStatus(asset.warrantyExpiry) === "Expiring Soon"
  ).length;

  const expiredCount = assets.filter(
    (asset) => getWarrantyStatus(asset.warrantyExpiry) === "Expired"
  ).length;

  const summaryCards = [
    {
      label: "Total Assets",
      value: assets.length,
      description: "Registered IT assets",
    },
    ...statusCounts,
    {
      label: "Warranty Alerts",
      value: expiringCount + expiredCount,
      description: `${expiringCount} expiring soon · ${expiredCount} expired`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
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
                item.href === "/assets"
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

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            Home / Asset Management
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Asset Management
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Manage your organization's IT hardware and asset lifecycle.
              </p>
            </div>

            <Link
              href="/assets/new"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              + Add Asset
            </Link>
          </div>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {"description" in item
                  ? item.description
                  : `${item.label} assets`}
              </p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5 md:p-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Asset Inventory
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Search, filter and view registered IT assets.
              </p>
            </div>
            <span className="text-sm text-slate-500">
              {assets.length} assets registered
            </span>
          </div>

          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:flex-wrap md:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search asset, serial number, employee..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:min-w-64"
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700"
            >
              <option>All categories</option>
              <option>Laptop</option>
              <option>Desktop</option>
              <option>Monitor</option>
              <option>Mobile</option>
              <option>Tablet</option>
              <option>Peripheral</option>
              <option>Network Equipment</option>
              <option>Other</option>
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700"
            >
              <option>All statuses</option>
              {ASSET_STATUSES.map((assetStatus) => (
                <option key={assetStatus} value={assetStatus}>
                  {assetStatus}
                </option>
              ))}
            </select>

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

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-6 py-4">Asset ID</th>
                  <th className="whitespace-nowrap px-6 py-4">Asset Name</th>
                  <th className="whitespace-nowrap px-6 py-4">Category</th>
                  <th className="whitespace-nowrap px-6 py-4">Manufacturer</th>
                  <th className="whitespace-nowrap px-6 py-4">Serial Number</th>
                  <th className="whitespace-nowrap px-6 py-4">Assigned To</th>
                  <th className="whitespace-nowrap px-6 py-4">Status</th>
                  <th className="whitespace-nowrap px-6 py-4">Warranty Expiry</th>
                  <th className="whitespace-nowrap px-6 py-4">Warranty Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredAssets.length > 0 ? (
                  filteredAssets.map((asset) => {
                    const warrantyStatus = getWarrantyStatus(asset.warrantyExpiry);

                    return (
                      <tr
                        key={asset.id}
                        className="border-b border-slate-100 hover:bg-slate-50"
                      >
                        <td className="whitespace-nowrap px-6 py-4">
                          <Link
                            href={`/assets/${asset.id}`}
                            className="font-medium text-blue-600 hover:underline"
                          >
                            {asset.id.slice(0, 8)}
                          </Link>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                          {asset.name}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {asset.category}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {asset.manufacturer || "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {asset.serialNumber || "—"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {asset.assignedTo || "Unassigned"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${getAssetStatusStyle(asset.status)}`}>
                            {asset.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                          {asset.warrantyExpiry || "Not recorded"}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${getWarrantyStyle(warrantyStatus)}`}>
                            {warrantyStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="px-6 py-16 text-center">
                      <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                          💻
                        </div>

                        <h3 className="font-semibold text-slate-800">
                          {assets.length === 0
                            ? "No assets registered yet"
                            : "No matching assets"}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {assets.length === 0
                            ? "Registered IT assets will appear here when asset records are added."
                            : "No assets match your current search or filters."}
                        </p>

                        {assets.length === 0 && (
                          <Link
                            href="/assets/new"
                            className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                          >
                            Add your first asset
                          </Link>
                        )}

                        {hasFilters && assets.length > 0 && (
                          <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-4 text-sm font-medium text-blue-600"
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
              Warranty status is calculated automatically from the recorded expiry date.
              Asset information is currently stored in this browser.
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
