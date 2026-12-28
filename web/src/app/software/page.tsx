"use client";

import Link from "next/link";
import { useState } from "react";

type Software = {
  id: string;
  name: string;
  version: string;
  publisher: string;
  platform: string;
  category: string;
  devices: number;
};

const softwareInventory: Software[] = [];

const categories = [
  "All categories",
  "Productivity",
  "Security",
  "Development",
  "Communication",
  "Other",
];

export default function SoftwarePage() {
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("All platforms");
  const [category, setCategory] = useState("All categories");

  const hasFilters =
    search !== "" ||
    platform !== "All platforms" ||
    category !== "All categories";

  const filteredSoftware = softwareInventory.filter((software) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      software.name,
      software.publisher,
      software.version,
    ].some((value) => value.toLowerCase().includes(searchText));

    const matchesPlatform =
      platform === "All platforms" || software.platform === platform;

    const matchesCategory =
      category === "All categories" || software.category === category;

    return matchesSearch && matchesPlatform && matchesCategory;
  });

  function clearFilters() {
    setSearch("");
    setPlatform("All platforms");
    setCategory("All categories");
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

        {/* NAVIGATION */}
        <nav className="flex gap-2 overflow-x-auto md:block md:space-y-2">
          <Link
            href="/"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Overview
          </Link>

          <Link
            href="/devices"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Devices
          </Link>

          <Link
            href="/employees"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Employees
          </Link>

          <Link
            href="/software"
            className="block shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white"
          >
            Software
          </Link>

          <Link
            href="/compliance"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Compliance
          </Link>

          <Link
            href="/settings"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Settings
          </Link>
        </nav>

        {/* PLATFORM VERSION */}
        <div className="mt-10 hidden rounded-xl bg-slate-900 p-4 md:block">
          <p className="text-xs text-slate-400">PLATFORM VERSION</p>
          <p className="mt-2 text-sm font-semibold">NexFleet V0.5</p>
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">Home / Software</p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Software Inventory
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                View and manage software installed across your endpoints.
              </p>
            </div>

            <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
              {softwareInventory.length} applications
            </span>
          </div>
        </header>

        {/* SOFTWARE INVENTORY */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Installed software
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter software discovered on your organization's
              endpoints.
            </p>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:flex-wrap md:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search software or publisher..."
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
              <option>Linux</option>
            </select>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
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

          {/* SOFTWARE TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-6 py-4">Software</th>
                  <th className="whitespace-nowrap px-6 py-4">Version</th>
                  <th className="whitespace-nowrap px-6 py-4">Publisher</th>
                  <th className="whitespace-nowrap px-6 py-4">Platform</th>
                  <th className="whitespace-nowrap px-6 py-4">Category</th>
                  <th className="whitespace-nowrap px-6 py-4">Devices</th>
                </tr>
              </thead>

              <tbody>
                {filteredSoftware.length > 0 ? (
                  filteredSoftware.map((software) => (
                    <tr
                      key={software.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                        {software.name}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {software.version}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {software.publisher}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {software.platform}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {software.category}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {software.devices}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                          📦
                        </div>

                        <h3 className="font-semibold text-slate-800">
                          {softwareInventory.length === 0
                            ? "No software discovered yet"
                            : "No matching software"}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {softwareInventory.length === 0
                            ? "Software inventory will appear here once endpoint discovery is connected."
                            : "No software matches your current search or filters."}
                        </p>

                        {hasFilters && softwareInventory.length > 0 && (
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
              Software information will be populated from connected endpoints.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.5</p>
        </footer>
      </main>
    </div>
  );
}