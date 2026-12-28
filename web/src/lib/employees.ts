export type Employee = {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: string;
};

// Employee records will be added when database integration is implemented.
export const employees: Employee[] = [];
