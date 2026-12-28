
import Link from "next/link";

export default function Home() {
  const statistics = [
    {
      title: "Total Devices",
      value: "—",
      description: "Awaiting device connection",
    },
    {
      title: "Active Devices",
      value: "—",
      description: "Awaiting device connection",
    },
    {
      title: "Employees",
      value: "0",
      description: "No employees registered yet",
    },
    {
      title: "Compliance Rate",
      value: "—",
      description: "Not evaluated yet",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      {/* SIDEBAR */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0 md:p-6">
        <div className="mb-6">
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
            className="block shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white"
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
            href="/assets"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Assets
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
        {/* HEADER */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              Home / Overview
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              Dashboard Overview
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Monitor and manage your organization's endpoints.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-xs text-slate-400">
              SIGNED IN AS
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              IT Administrator
            </p>
          </div>
        </header>

        {/* STATISTICS CARDS */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h3 className="mt-3 text-3xl font-bold text-slate-900">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          ))}
        </section>

        {/* DEVICE INVENTORY */}
        <section className="mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Device Inventory
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Devices will appear here after enrollment.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Device</th>
                  <th className="px-6 py-4">Hostname</th>
                  <th className="px-6 py-4">Assigned Employee</th>
                  <th className="px-6 py-4">Operating System</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <p className="font-medium text-slate-700">
                      No devices connected
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      Device information will appear here after enrollment.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* BOTTOM PANELS */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Device Compliance
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Endpoint security and compliance information.
            </p>

            <div className="mt-6 rounded-lg bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-700">
                Compliance evaluation pending
              </p>

              <p className="mt-2 text-sm text-slate-400">
                No device security information has been collected yet.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Recent Activity
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Latest endpoint management activities.
            </p>

            <div className="mt-6 rounded-lg bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-700">
                No activity recorded
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Activities will appear here when NexFleet receives real data.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.

          <p className="mt-1">
            Development Version V0.6
          </p>
        </footer>
      </main>
    </div>
  );
}
