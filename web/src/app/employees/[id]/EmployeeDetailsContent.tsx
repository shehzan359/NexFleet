
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { employees } from "@/lib/employees";

export default function EmployeeDetailsContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const employee = employees.find((item) => item.id === id);

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      {/* SIDEBAR */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0 md:p-6">
        <div className="mb-8">
          <Link href="/">
            <h1 className="text-2xl font-bold">NexFleet</h1>
          </Link>
          <p className="mt-1 text-xs tracking-widest text-slate-400">
            ENDPOINT MANAGEMENT
          </p>
        </div>

        <nav className="space-y-2">
          <Link href="/" className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            Overview
          </Link>
          <Link href="/devices" className="block rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            Devices
          </Link>
          <Link href="/employees" className="block rounded-lg bg-blue-600 px-4 py-3 text-sm text-white">
            Employees
          </Link>
        </nav>

        <div className="mt-10 rounded-xl bg-slate-900 p-4">
          <p className="text-xs text-slate-400">PLATFORM VERSION</p>
          <p className="mt-2 text-sm font-semibold">NexFleet V0.3</p>
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            Home / Employees / Employee Profile
          </p>

          <Link
            href="/employees"
            className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
          >
            ← Back to Employees
          </Link>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Employee Profile
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Employee ID: {id}
          </p>
        </header>

        {/* EMPLOYEE OVERVIEW */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
              👤
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                {employee?.name ?? "Employee not found"}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {employee?.role ?? "No employee record exists with this ID."}
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {employee?.status ?? "Not registered"}
            </span>
          </div>
        </section>

        {/* EMPLOYEE INFORMATION */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-lg font-semibold text-slate-900">
            Employee information
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Full Name", employee?.name ?? "Not registered"],
              ["Email Address", employee?.email ?? "Not registered"],
              ["Department", employee?.department ?? "Not assigned"],
              ["Job Title", employee?.role ?? "Not assigned"],
              ["Employee ID", id],
              ["Account Status", employee?.status ?? "Not evaluated"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ASSIGNED DEVICES */}
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">
            Assigned devices
          </h3>

          <div className="py-10 text-center">
            <div className="mb-3 text-3xl">💻</div>
            <h4 className="font-medium text-slate-800">
              No devices assigned
            </h4>
            <p className="mt-2 text-sm text-slate-500">
              Device assignments will appear when employee and device
              records are connected.
            </p>
            <Link
              href="/devices"
              className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              View device inventory →
            </Link>
          </div>
        </section>

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.3</p>
        </footer>
      </main>
    </div>
  );
}
