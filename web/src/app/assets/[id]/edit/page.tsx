
"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getAssetById,
  updateAsset,
  ASSET_STATUSES,
  type Asset,
} from "@/lib/assets";
import { getEmployees, type Employee } from "@/lib/employees";

function EditAssetContent() {
  const params = useParams();
  const router = useRouter();
  const assetId = params.id as string;

  const [asset, setAsset] = useState<Asset | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedAsset = getAssetById(assetId);
    setAsset(savedAsset ?? null);
    setEmployees(getEmployees());
    setLoading(false);
  }, [assetId]);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    if (!asset) return;

    const { name, value } = event.target;

    setAsset({
      ...asset,
      [name]: value,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!asset) return;

    try {
      updateAsset(asset);
      router.push(`/assets/${asset.id}`);
    } catch {
      setError("Unable to update the asset. Please try again.");
    }
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-medium text-slate-700";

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
          <Link href="/" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Overview</Link>
          <Link href="/devices" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Devices</Link>
          <Link href="/employees" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Employees</Link>
          <Link href="/software" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Software</Link>
          <Link href="/compliance" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Compliance</Link>
          <Link href="/assets" className="block shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white">Assets</Link>
          <Link href="/settings" className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">Settings</Link>
        </nav>

        <div className="mt-10 hidden rounded-xl bg-slate-900 p-4 md:block">
          <p className="text-xs text-slate-400">PLATFORM VERSION</p>
          <p className="mt-2 text-sm font-semibold">NexFleet V0.6</p>
          <p className="mt-1 text-xs text-green-400">Development Environment</p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            <Link href="/assets" className="hover:text-blue-600">Assets</Link>
            {" / "}
            <Link href={`/assets/${assetId}`} className="hover:text-blue-600">
              Asset Details
            </Link>
            {" / "}Edit
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Edit Asset
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Update the information for this registered asset.
          </p>
        </header>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center text-slate-500">
            Loading asset...
          </div>
        ) : !asset ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h3 className="font-semibold text-slate-800">Asset not found</h3>
            <Link href="/assets" className="mt-4 inline-block text-sm text-blue-600">
              Return to Asset Inventory
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="border-b border-slate-200 p-5 md:p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Asset Information
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Asset ID: {asset.id}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-6">
              <label className={labelClass}>
                Asset Name *
                <input name="name" value={asset.name} onChange={handleChange}
                  className={inputClass} required />
              </label>

              <label className={labelClass}>
                Category *
                <select name="category" value={asset.category} onChange={handleChange}
                  className={inputClass} required>
                  <option>Laptop</option>
                  <option>Desktop</option>
                  <option>Mobile</option>
                  <option>Tablet</option>
                  <option>Monitor</option>
                  <option>Peripheral</option>
                  <option>Network Equipment</option>
                  <option>Other</option>
                </select>
              </label>

              <label className={labelClass}>
                Manufacturer
                <input name="manufacturer" value={asset.manufacturer} onChange={handleChange}
                  className={inputClass} />
              </label>

              <label className={labelClass}>
                Model
                <input name="model" value={asset.model} onChange={handleChange}
                  className={inputClass} />
              </label>

              <label className={labelClass}>
                Serial Number
                <input name="serialNumber" value={asset.serialNumber} onChange={handleChange}
                  className={inputClass} />
              </label>

              <label className={labelClass}>
                Asset Status *
                <select name="status" value={asset.status} onChange={handleChange}
                  className={inputClass} required>
                  {ASSET_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label className={labelClass}>
                Purchase Date
                <input type="date" name="purchaseDate" value={asset.purchaseDate}
                  onChange={handleChange} className={inputClass} />
              </label>

              <label className={labelClass}>
                Warranty Expiry
                <input type="date" name="warrantyExpiry" value={asset.warrantyExpiry}
                  onChange={handleChange} className={inputClass} />
              </label>

              <label className={`${labelClass} md:col-span-2`}>
                Assigned Employee
                <select
                  name="assignedTo"
                  value={asset.assignedTo}
                  onChange={handleChange}
                  className={inputClass}
                  disabled={employees.length === 0}
                >
                  <option value="">
                    {employees.length === 0
                      ? "No employees available"
                      : "Select an employee"}
                  </option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.name}>
                      {employee.name} — {employee.department}
                    </option>
                  ))}
                  {asset.assignedTo &&
                    !employees.some((employee) => employee.name === asset.assignedTo) && (
                      <option value={asset.assignedTo}>
                        {asset.assignedTo} (existing assignment)
                      </option>
                    )}
                </select>
              </label>
            </div>

            {error && (
              <p className="mx-6 mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-wrap justify-between gap-3 border-t border-slate-200 p-5 md:px-6">
              <Link
                href={`/assets/${asset.id}`}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}

export default function EditAssetPage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-600">Loading...</div>}>
      <EditAssetContent />
    </Suspense>
  );
}
