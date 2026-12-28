
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  addAsset,
  ASSET_STATUSES,
  type AssetStatus,
} from "@/lib/assets";
import { getEmployees, type Employee } from "@/lib/employees";

export default function NewAssetPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    manufacturer: "",
    model: "",
    serialNumber: "",
    purchaseDate: "",
    warrantyExpiry: "",
    status: "Stock" as AssetStatus,
    assignedTo: "",
  });

  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      addAsset({
        ...form,
        status: form.status,
      });

      setMessage("Asset saved successfully!");
      setError("");

      setForm({
        name: "",
        category: "",
        manufacturer: "",
        model: "",
        serialNumber: "",
        purchaseDate: "",
        warrantyExpiry: "",
        status: "Stock",
        assignedTo: "",
      });
    } catch {
      setError("Unable to save the asset. Please try again.");
      setMessage("");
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
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            <Link href="/assets" className="hover:text-blue-600">
              Assets
            </Link>
            {" / "}Add Asset
          </p>

          <div className="mt-3">
            <h2 className="text-3xl font-bold text-slate-900">
              Add New Asset
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Register a hardware or IT asset in your organization.
            </p>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Asset Information
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Enter the asset details below. Fields marked with * are required.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-6">
            <div>
              <label className={labelClass}>
                Asset Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. MacBook Pro 14"
                  className={inputClass}
                  required
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Category *
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select category</option>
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
            </div>

            <div>
              <label className={labelClass}>
                Manufacturer
                <input
                  name="manufacturer"
                  value={form.manufacturer}
                  onChange={handleChange}
                  placeholder="e.g. Apple, Dell, Lenovo"
                  className={inputClass}
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Model
                <input
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  placeholder="Enter model"
                  className={inputClass}
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Serial Number
                <input
                  name="serialNumber"
                  value={form.serialNumber}
                  onChange={handleChange}
                  placeholder="Enter serial number"
                  className={inputClass}
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Asset Status *
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  {ASSET_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Purchase Date
                <input
                  type="date"
                  name="purchaseDate"
                  value={form.purchaseDate}
                  onChange={handleChange}
                  className={inputClass}
                />
              </label>
            </div>

            <div>
              <label className={labelClass}>
                Warranty Expiry
                <input
                  type="date"
                  name="warrantyExpiry"
                  value={form.warrantyExpiry}
                  onChange={handleChange}
                  className={inputClass}
                />
              </label>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>
                Assigned Employee
                <select
                  name="assignedTo"
                  value={form.assignedTo}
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
                </select>
              </label>

              <p className="mt-2 text-xs text-slate-400">
                {employees.length === 0
                  ? "Add employees to the Employee Directory before assigning assets."
                  : "Select an employee from your Employee Directory."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-5 md:px-6">
            <Link
              href="/assets"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save Asset
            </button>
          </div>

          {message && (
            <div className="mx-5 mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 md:mx-6">
              {message}
            </div>
          )}

          {error && (
            <div className="mx-5 mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 md:mx-6">
              {error}
            </div>
          )}
        </form>

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}
