import { useQuery, useQueryClient } from "@tanstack/react-query";
import { organizationService } from "../../services/organizationService";
import OrganizationForm from "./OrganizationForm";
import { Show, SignInButton } from "@clerk/react";
import "./organization.css";

function Organization() {
  const queryClient = useQueryClient();

  // Fetch and cache organization members
  const {
    data: roles = [],
    isPending: loading,
    isError: error,
  } = useQuery({
    queryKey: ["organization"],
    queryFn: () => organizationService.getAll(),
    staleTime: 60000,
  });

  // Refresh organization data after adding a member
  const refreshOrganization = () => {
    void queryClient.invalidateQueries({
      queryKey: ["organization"],
    });
  };

  return (
    <main>
      <section className="organization">
        <h1>Organization</h1>

        {/* Show form only to logged-in users */}
        <Show when="signed-in">
          <OrganizationForm
            onPersonAdded={refreshOrganization}
          />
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
            <h3>Add Organization Member</h3>
            <p>Please sign in to add a new organization member.</p>

            <SignInButton mode="modal">
              <button>Sign In</button>
            </SignInButton>
          </section>
        </Show>

        {loading && <p>Loading organization members...</p>}

        {error && (
          <p role="alert">
            Unable to load organization members.
          </p>
        )}

        <div className="organization-list">
          {roles.map((person) => (
            <div className="organization-row" key={person.role}>
              <span className="organization-name">
                {person.firstName} {person.lastName}
              </span>

              <span className="organization-role">
                {person.role}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Organization;