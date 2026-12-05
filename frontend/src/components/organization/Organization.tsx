import { useEffect, useState } from "react";
import { organizationService } from "../../services/organizationService";
import OrganizationForm from "./OrganizationForm";
import { Show, SignInButton } from "@clerk/react";
import type { Role } from "../../types";
import "./organization.css";

function Organization() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Retrieve organization members from the back-end
  const refreshOrganization = async () => {
    try {
      setError("");

      const people = await organizationService.getAll();
      setRoles(people);
    } catch {
      setError("Unable to load organization members.");
    } finally {
      setLoading(false);
    }
  };

  // Load organization members when the page opens
  useEffect(() => {
    void refreshOrganization();
  }, []);

  return (
    <main>
      <section className="organization">
        <h1>Organization</h1>

        {/* Show form only to logged-in users */}
        <Show when="signed-in">
          <OrganizationForm
            onPersonAdded={() => {
              void refreshOrganization();
            }}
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

        {error && <p role="alert">{error}</p>}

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