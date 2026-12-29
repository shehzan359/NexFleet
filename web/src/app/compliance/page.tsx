
"use client";

import Link from "next/link";

export default function CompliancePage() {
  const navigation = [
    { name: "Overview", href: "/" },
    { name: "Devices", href: "/devices" },
    { name: "Employees", href: "/employees" },
    { name: "Software", href: "/software" },
    { name: "Compliance", href: "/compliance" },
    { name: "Assets", href: "/assets" },
    { name: "Settings", href: "/settings" },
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

        <nav className="flex gap-2 overflow-x-auto md:block md:space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block shrink-0 rounded-lg px-4 py-3 text-sm ${
                item.href === "/compliance"
                  ? "bg-blue-600 font-medium text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* PLATFORM VERSION */}
        <div className="mt-10 hidden rounded-xl bg-slate-900 p-4 md:block">
          <p className="text-xs text-slate-400">
            PLATFORM VERSION
          </p>
          <p className="mt-2 text-sm font-semibold">
            NexFleet V0.6
          </p>
          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500">
            Home / Compliance
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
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
          <h3 className="text-lg font-semibold">
            Compliance Assessment
          </h3>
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
          <h3 className="text-lg font-semibold">
            Security Checks
          </h3>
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

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}
