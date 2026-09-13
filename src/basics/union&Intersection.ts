let statuses: string | number;
statuses = "Not found";
statuses = 200;

type Role = "admin" | "editor" | "viewer";
const userRole: Role = "editor";

type SuccessResponse = {
  status: "success";
  data: string[];
};

type ErrorResponse = {
  status: "error";
  message: string;
  code: number;
};

type ApiResponse = SuccessResponse | ErrorResponse;

// Union
type PersonA = {
  name: string;
  age: number;
};

type Employee = PersonA & {
  employeeId: number;
  department: string;
};

const employee: Employee = {
  name: "Sakibul",
  age: 25,
  employeeId: 233,
  department: "dev",
};
