
import Link from "next/link";

const sections = [
  {
    title: "Overview",
    description: "Hostname, platform, serial number and assigned employee.",
    icon: "🖥️",
  },
  {
    title: "Hardware",
    description: "Device model, processor, memory and storage.",
    icon: "⚙️",
  },
  {
    title: "Operating System",
    description: "OS name, version, build and architecture.",
    icon: "💻",
  },
  {
    title: "Software",
    description: "Installed applications and software versions.",
    icon: "📦",
  },
  {
    title: "Security",
    description: "FileVault, firewall and encryption information.",
    icon: "🛡️",
  },
  {
    title: "Activity",
    description: "Last check-in and endpoint activity history.",
    icon: "📊",
  },
];

export default async function HostDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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

          <Link
            href="/"
            className="block shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
          >
            Overview
          </Link>

          <Link
            href="/devices"
            className="block shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white"
          >
            Devices
          </Link>

          {["Employees", "Software", "Compliance", "Settings"].map(
            (item) => (
              <div
                key={item}
                className="shrink-0 rounded-lg px-4 py-3 text-sm text-slate-300"
              >
                {item}
              </div>
            )
          )}

        </nav>

        <div className="mt-10 hidden rounded-xl bg-slate-900 p-4 md:block">
          <p className="text-xs text-slate-400">
            PLATFORM VERSION
          </p>

          <p className="mt-2 text-sm font-semibold">
            NexFleet V0.2
          </p>

          <p className="mt-1 text-xs text-green-400">
            Development Environment
          </p>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* BREADCRUMB */}
        <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <span>/</span>

          <Link href="/devices" className="hover:text-blue-600">
            Devices
          </Link>

          <span>/</span>

          <span className="text-slate-800">
            Host Details
          </span>
        </div>

        {/* HOST HEADER */}
        <header className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex flex-wrap items-start justify-between gap-4">

            <div>
              <p className="text-sm text-slate-500">
                HOST DETAILS
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                {id}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Endpoint information will appear after enrollment.
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              Not connected
            </span>

          </div>

        </header>

        {/* HOST INFORMATION */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

          <h3 className="text-lg font-semibold text-slate-900">
            Endpoint information
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Actual endpoint information will be collected when a device is enrolled.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              "Hostname",
              "Serial Number",
              "Platform",
              "Operating System",
              "Assigned Employee",
              "Last Check-in",
            ].map((field) => (
              <div
                key={field}
                className="rounded-lg bg-slate-50 p-4"
              >
                <p className="text-xs font-medium uppercase text-slate-400">
                  {field}
                </p>

                <p className="mt-2 text-sm font-medium text-slate-500">
                  Not collected
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* HOST DETAILS SECTIONS */}
        <section>

          <h3 className="mb-4 text-lg font-semibold text-slate-900">
            Host information
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <div className="mb-4 text-2xl">
                  {section.icon}
                </div>

                <h4 className="font-semibold text-slate-900">
                  {section.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {section.description}
                </p>

                <p className="mt-4 text-xs text-slate-400">
                  Data not available
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.

          <p className="mt-1">
            Development Version V0.2
          </p>
        </footer>

      </main>

    </div>
  );
}
