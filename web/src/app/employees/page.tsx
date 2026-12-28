"use client";

import Link from "next/link";
import { useState } from "react";
import { employees } from "@/lib/employees";

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [status, setStatus] = useState("All statuses");

  const hasFilters =
    search !== "" ||
    department !== "All departments" ||
    status !== "All statuses";

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      employee.name,
      employee.email,
      employee.department,
      employee.role,
    ].some((value) => value.toLowerCase().includes(searchText));

    const matchesDepartment =
      department === "All departments" ||
      employee.department === department;

    const matchesStatus =
      status === "All statuses" ||
      employee.status.toLowerCase() === status.toLowerCase();

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  function clearFilters() {
    setSearch("");
    setDepartment("All departments");
    setStatus("All statuses");
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      {/* SIDEBAR */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0 md:p-6">
        <div className="mb-8">
          <Link href="/">
            <h1 className="text-2xl font-bold tracking-wide">
              NexFleet
            </h1>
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
            className="block shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white"
          >
            Employees
          </Link>

          <Link
            href="/software"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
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
        {/* PAGE HEADER */}
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            Home / Employees
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Employees
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                View and manage your organization's employees.
              </p>
            </div>

            <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
              {employees.length} employees registered
            </span>
          </div>
        </header>

        {/* EMPLOYEE DIRECTORY */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Employee directory
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter your organization's employees.
            </p>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:flex-wrap md:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, role..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:min-w-64"
            />

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700"
            >
              <option>All departments</option>
              <option>IT</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Engineering</option>
              <option>Operations</option>
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-700"
            >
              <option>All statuses</option>
              <option>Active</option>
              <option>Inactive</option>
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

          {/* EMPLOYEE TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="whitespace-nowrap px-6 py-4">Name</th>
                  <th className="whitespace-nowrap px-6 py-4">Email</th>
                  <th className="whitespace-nowrap px-6 py-4">Department</th>
                  <th className="whitespace-nowrap px-6 py-4">Role</th>
                  <th className="whitespace-nowrap px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-6 py-4">
                        <Link
                          href={`/employees/${employee.id}`}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          {employee.name}
                        </Link>
                      </td>

                      <td className="whitespace-nowrap px-6 py-4">
                        {employee.email}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4">
                        {employee.department}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4">
                        {employee.role}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4">
                        {employee.status}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <div className="mx-auto max-w-md">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                          👥
                        </div>

                        <h3 className="font-semibold text-slate-800">
                          {employees.length === 0
                            ? "No employees registered yet"
                            : "No matching employees"}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {employees.length === 0
                            ? "Once employee records are added, their details will appear here."
                            : "No employees match your current search or filters."}
                        </p>

                        {hasFilters && employees.length > 0 && (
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
              Employee information will be populated from registered employee records.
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