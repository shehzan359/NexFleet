"use client";

import Link from "next/link";
import { useTheme } from "../theme-provider";

const navigation = [
  { name: "Overview", href: "/" },
  { name: "Devices", href: "/devices" },
  { name: "Employees", href: "/employees" },
  { name: "Software", href: "/software" },
  { name: "Compliance", href: "/compliance" },
  { name: "Assets", href: "/assets" },
  { name: "Settings", href: "/settings" },
];

const settingsSections = [
  {
    id: "general",
    number: "01",
    title: "General Settings",
    description:
      "Manage organization information, regional preferences and timezone.",
    items: ["Organization details", "Regional preferences"],
  },
  {
    id: "appearance",
    number: "02",
    title: "Appearance",
    description:
      "Customize the NexFleet interface and display preferences.",
    items: ["Light and dark themes", "Interface preferences"],
  },
  {
    id: "profile",
    number: "03",
    title: "User Profile",
    description:
      "Manage your personal profile and account information.",
    items: ["Profile information", "Account details"],
  },
  {
    id: "devices",
    number: "04",
    title: "Device Settings",
    description:
      "Configure default preferences for endpoint inventory and management.",
    items: ["Inventory preferences", "Device configuration"],
  },
  {
    id: "security",
    number: "05",
    title: "Security",
    description: "Security and account protection settings.",
    items: ["Authentication", "Session management"],
  },
  {
    id: "integrations",
    number: "06",
    title: "Integrations",
    description:
      "Manage connections to FleetDM and other endpoint management services.",
    items: ["FleetDM", "Future UEM integrations"],
  },
  {
    id: "about",
    number: "07",
    title: "About NexFleet",
    description:
      "View application information, version and technology details.",
    items: ["Application version", "Technology stack"],
  },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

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
                item.href === "/settings"
                  ? "bg-blue-600 font-medium text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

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
            Home / Settings
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Settings
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Configure and manage your NexFleet platform.
          </p>
        </header>

        {/* SETTINGS OVERVIEW */}
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">
            Platform Configuration
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Manage organization preferences, user settings, device
            configuration and integrations from one place.
          </p>

          <p className="mt-4 text-xs text-slate-500">
            Settings are being introduced incrementally. Individual
            configuration features will become available as they are
            implemented.
          </p>
        </section>

        {/* SETTINGS SECTIONS */}
        <section>
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-slate-900">
              Configuration Categories
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Select a category to explore its configuration options.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {settingsSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-blue-600">
                    {section.number}
                  </span>

                  <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                    →
                  </span>
                </div>

                <h4 className="font-semibold text-slate-900">
                  {section.title}
                </h4>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                  {section.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION CONTENT */}
        <div className="mt-8 space-y-5">
          {settingsSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {section.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {section.description}
                  </p>
                </div>

                {section.id === "appearance" ? (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    Available
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Planned
                  </span>
                )}
              </div>

              {/* APPEARANCE THEME SWITCH */}
              {section.id === "appearance" && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="mb-4">
                    <h4 className="font-semibold text-slate-900">
                      Interface Theme
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Choose how NexFleet appears across the application.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setTheme("light")}
                      aria-pressed={theme === "light"}
                      className={`rounded-lg border px-5 py-3 text-sm font-medium transition ${
                        theme === "light"
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
                      }`}
                    >
                      ☀ Light Mode
                    </button>

                    <button
                      type="button"
                      onClick={() => setTheme("dark")}
                      aria-pressed={theme === "dark"}
                      className={`rounded-lg border px-5 py-3 text-sm font-medium transition ${
                        theme === "dark"
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
                      }`}
                    >
                      ☾ Dark Mode
                    </button>
                  </div>

                  <p className="mt-4 text-xs text-slate-500">
                    Current theme:{" "}
                    <span className="font-semibold capitalize">
                      {theme}
                    </span>
                    . Your selection is saved automatically.
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          NexFleet · One Platform. Every Endpoint. Complete Visibility.
          <p className="mt-1">Development Version V0.6</p>
        </footer>
      </main>
    </div>
  );
}