"use client";

import Link from "next/link";

export default function CompliancePage() {
  const navigation = [
    { name: "Overview", href: "/" },
    { name: "Devices", href: "/devices" },
    { name: "Employees", href: "/employees" },
    { name: "Software", href: "/software" },
    { name: "Compliance", href: "/compliance" },
  ];

  const checks = [
    {
      name: "Disk Encryption",
      description: "Monitor whether device storage encryption is enabled.",
    },
    {
      name: "Firewall",
      description: "Monitor endpoint firewall protection.",
    },
    {
      name: "OS Updates",
      description: "Monitor operating system update status.",
    },
    {
      name: "Device Check-in",
      description: "Monitor when devices last reported their status.",
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <aside className="flex w-64 shrink-0 flex-col bg-slate-900 text-white">
        <div className="border-b border-slate-800 px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight">NexFleet</h1>
          <p className="mt-1 text-xs text-slate-400">
            Endpoint Management
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block rounded-lg px-4 py-3 text-sm ${
                item.name === "Compliance"
                  ? "bg-blue-600 font-medium text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="rounded-lg px-4 py-3 text-sm text-slate-400">
            Settings
          </div>
        </nav>

        <div className="border-t border-slate-800 px-6 py-4">
          <p className="text-xs text-slate-400">NexFleet V0.5</p>
          <p className="mt-1 text-xs text-slate-500">
            Device Health & Compliance
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            NexFleet / Compliance
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Device Health & Compliance
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Monitor endpoint security, health and compliance status.
          </p>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Devices", value: "—" },
            { label: "Compliant Devices", value: "—" },
            { label: "Non-Compliant Devices", value: "—" },
            { label: "Pending Assessment", value: "—" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold text-slate-800">
                {item.value}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Awaiting endpoint data
              </p>
            </div>
          ))}
        </section>

        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Compliance Assessment</h3>
          <p className="mt-2 text-sm text-slate-500">
            No compliance assessment has been performed yet.
          </p>
          <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="font-medium text-slate-700">
              No device health data available
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Connect endpoint monitoring to begin collecting device health
              and security information.
            </p>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Security Checks</h3>
          <p className="mt-1 text-sm text-slate-500">
            Security checks planned for endpoint monitoring.
          </p>

          <div className="mt-5 divide-y divide-slate-100">
            {checks.map((check) => (
              <div
                key={check.name}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium text-slate-800">
                    {check.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {check.description}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                  Not assessed
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}