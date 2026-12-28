
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { addEmployee, getEmployees, type Employee } from "@/lib/employees";

const navigation = [
  { name: "Overview", href: "/" },
  { name: "Devices", href: "/devices" },
  { name: "Employees", href: "/employees" },
  { name: "Software", href: "/software" },
  { name: "Compliance", href: "/compliance" },
  { name: "Assets", href: "/assets" },
  { name: "Settings", href: "/settings" },
];

const departments = [
  "IT",
  "HR",
  "Finance",
  "Engineering",
  "Operations",
  "Other",
];

const roles = [
  "IT Engineer",
  "System Administrator",
  "Network Engineer",
  "IT Support Specialist",
  "Software Engineer",
  "Security Engineer",
  "HR Executive",
  "Finance Executive",
  "Manager",
  "Other",
];

const inputClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const labelClass = "text-sm font-medium text-slate-700";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [status, setStatus] = useState("All statuses");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    role: "",
    status: "Active",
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

    setError("");
    setMessage("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = form.email.trim().toLowerCase();

    if (
      employees.some(
        (employee) => employee.email.toLowerCase() === normalizedEmail
      )
    ) {
      setError("An employee with this email address already exists.");
      return;
    }

    try {
      const newEmployee = addEmployee({
        name: form.name.trim(),
        email: normalizedEmail,
        department: form.department,
        role: form.role,
        status: form.status,
      });

      setEmployees(getEmployees());
      setForm({
        name: "",
        email: "",
        department: "",
        role: "",
        status: "Active",
      });

      setShowForm(false);
      setError("");
      setMessage(`${newEmployee.name} added successfully!`);
    } catch {
      setError("Unable to save employee. Please try again.");
    }
  }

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
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block shrink-0 rounded-lg px-4 py-3 text-sm ${
                item.href === "/employees"
                  ? "bg-blue-600 font-medium text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              {item.name}
            </Link>
          ))}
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
          <p className="text-sm text-slate-500">Home / Employees</p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Employees
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                View and manage your organization's employees.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setMessage("");
              }}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              {showForm ? "Close Form" : "+ Add Employee"}
            </button>
          </div>

          <div className="mt-4">
            <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
              {employees.length} employees registered
            </span>
          </div>
        </header>

        {message && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            {message}
          </div>
        )}

        {showForm && (
          <section className="mb-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5 md:p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Register New Employee
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Enter employee information below.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2 md:p-6">
                <label className={labelClass}>
                  Employee Name *
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={inputClass}
                    required
                  />
                </label>

                <label className={labelClass}>
                  Email Address *
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="employee@company.com"
                    className={inputClass}
                    required
                  />
                </label>

                <label className={labelClass}>
                  Department *
                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select department</option>
                    {departments.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={labelClass}>
                  Role *
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select role</option>
                    {roles.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={labelClass}>
                  Employee Status *
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </label>
              </div>

              {error && (
                <p className="mx-5 mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 md:mx-6">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-200 p-5 md:px-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5 md:p-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Employee Directory
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter your organization's employees.
            </p>
          </div>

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
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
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
                            ? "Use Add Employee to register your first employee."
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
              Employee records are currently stored in this browser.
            </p>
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
