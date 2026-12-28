
"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getAssetById,
  deleteAsset,
  type Asset,
} from "@/lib/assets";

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

function AssetDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const assetId = params.id as string;

  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const savedAsset = getAssetById(assetId);
    setAsset(savedAsset ?? null);
    setLoading(false);
  }, [assetId]);

  function handleDelete() {
    if (!asset) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${asset.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      deleteAsset(asset.id);
      router.push("/assets");
    } catch {
      setDeleting(false);
      window.alert("Unable to delete the asset. Please try again.");
    }
  }

  const details = [
    { label: "Asset ID", value: asset?.id },
    { label: "Asset Name", value: asset?.name },
    { label: "Category", value: asset?.category },
    { label: "Manufacturer", value: asset?.manufacturer },
    { label: "Model", value: asset?.model },
    { label: "Serial Number", value: asset?.serialNumber },
    { label: "Assigned Employee", value: asset?.assignedTo },
    { label: "Asset Status", value: asset?.status },
    { label: "Purchase Date", value: asset?.purchaseDate },
    { label: "Warranty Expiry", value: asset?.warrantyExpiry },
  ];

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
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        <header className="mb-8">
          <p className="text-sm text-slate-500">
            <Link href="/assets" className="hover:text-blue-600">
              Assets
            </Link>
            {" / "}Asset Details
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Asset Details
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                View and manage asset information, ownership and lifecycle details.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {asset && (
                <>
                  <Link
                    href={`/assets/${assetId}/edit`}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Edit Asset
                  </Link>

                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {deleting ? "Deleting..." : "Delete Asset"}
                  </button>
                </>
              )}

              <Link
                href="/assets"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Back to Assets
              </Link>
            </div>
          </div>
        </header>

        {/* ASSET INFORMATION */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Asset Information
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Reference: {assetId}
            </p>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-slate-500">
              Loading asset details...
            </div>
          ) : asset ? (
            <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 md:p-6">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="rounded-lg border border-slate-100 bg-slate-50 p-4"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {detail.label}
                  </p>

                  {detail.label === "Asset Status" ? (
                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getAssetStatusStyle(detail.value || "")}`}
                    >
                      {detail.value || "Not recorded"}
                    </span>
                  ) : (
                    <p className="mt-2 break-words text-sm font-semibold text-slate-900">
                      {detail.value || "Not recorded"}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <h3 className="font-semibold text-slate-800">
                Asset not found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                This asset does not exist in the current browser storage.
              </p>
              <Link
                href="/assets"
                className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Return to Asset Inventory
              </Link>
            </div>
          )}
        </section>

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>

      </main>
    </div>
  );
}

export default function AssetDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-100 p-8 text-slate-600">
          Loading asset details...
        </div>
      }
    >
      <AssetDetailsContent />
    </Suspense>
  );
}
