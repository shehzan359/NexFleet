
export type Employee = {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: string;
};

const STORAGE_KEY = "nexfleet_employees";

// Temporary compatibility for the existing Employees page
export const employees: Employee[] = [];

// Retrieve all employees from browser storage
export function getEmployees(): Employee[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedEmployees = localStorage.getItem(STORAGE_KEY);

    if (!storedEmployees) {
      return [];
    }

    return JSON.parse(storedEmployees) as Employee[];
  } catch {
    return [];
  }
}

// Add a new employee
export function addEmployee(
  employeeData: Omit<Employee, "id">
): Employee {
  const currentEmployees = getEmployees();

  const newEmployee: Employee = {
    ...employeeData,
    id: crypto.randomUUID(),
  };

  const updatedEmployees = [...currentEmployees, newEmployee];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedEmployees)
  );

  return newEmployee;
}

// Retrieve one employee by ID
export function getEmployeeById(
  id: string
): Employee | undefined {
  return getEmployees().find((employee) => employee.id === id);
}

// Update an existing employee
export function updateEmployee(updatedEmployee: Employee): void {
  const currentEmployees = getEmployees();

  const updatedEmployees = currentEmployees.map((employee) =>
    employee.id === updatedEmployee.id ? updatedEmployee : employee
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedEmployees)
  );
}

// Delete an employee
export function deleteEmployee(id: string): void {
  const updatedEmployees = getEmployees().filter(
    (employee) => employee.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedEmployees)
  );
}
