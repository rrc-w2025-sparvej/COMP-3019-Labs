import { useQuery, useQueryClient } from "@tanstack/react-query";
import EmployeeForm from "./EmployeeForm";
import { employeeService } from "../../services/employeeService";
import { Show, SignInButton } from "@clerk/react";

function EmployeeDirectory() {
  const queryClient = useQueryClient();

  // Fetch and cache employees
  const {
    data: employees = [],
    isPending: employeesLoading,
    isError: employeesError,
  } = useQuery({
    queryKey: ["employees"],
    queryFn: () => employeeService.getEmployees(),
    staleTime: 60000,
  });

  // Fetch and cache departments
  const {
    data: departments = [],
    isPending: departmentsLoading,
    isError: departmentsError,
  } = useQuery({
    queryKey: ["departments"],
    queryFn: () => employeeService.getDepartments(),
    staleTime: 60000,
  });

  const loading = employeesLoading || departmentsLoading;
  const error = employeesError || departmentsError;

  // Refresh employee data after adding an employee
  const refreshEmployees = () => {
    void queryClient.invalidateQueries({
      queryKey: ["employees"],
    });
  };

  return (
    <main>
      <h2>Employee Directory</h2>

      {/* Show employee form only to logged-in users */}
      <Show when="signed-in">
        <EmployeeForm onEmployeeAdded={refreshEmployees} />
      </Show>

      {/* Display login prompt to logged-out users */}
      <Show when="signed-out">
        <section
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        >
          <h3>Add Employee</h3>
          <p>Please sign in to add a new employee.</p>

          <SignInButton mode="modal">
            <button>Sign In</button>
          </SignInButton>
        </section>
      </Show>

      {loading && <p>Loading employees...</p>}

      {error && (
        <p role="alert">Unable to load employee data.</p>
      )}

      {!loading &&
        !error &&
        departments.map((department) => {
          const departmentEmployees = employees.filter(
            (employee) =>
              employee.departmentId === department.id
          );

          return (
            <section key={department.id}>
              <h3>{department.name}</h3>

              {departmentEmployees.length === 0 ? (
                <p>No employees in this department.</p>
              ) : (
                <ul>
                  {departmentEmployees.map((employee) => (
                    <li key={employee.id}>
                      {employee.firstName} {employee.lastName}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
    </main>
  );
}

export default EmployeeDirectory;