import type { FormEvent } from "react";
import { useAuth } from "@clerk/react";
import { useFormInput } from "./useFormInput";
import { organizationService } from "../services/organizationService";

export function useOrganizationForm(onPersonAdded: () => void) {
  const { getToken } = useAuth();

  const firstName = useFormInput("");
  const lastName = useFormInput("");
  const role = useFormInput("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Check the first name
    const firstNameValid = firstName.validate((value) =>
      value.trim().length >= 3
        ? ""
        : "First name must have at least 3 characters."
    );

    // Check that a role was entered
    const roleValid = role.validate((value) =>
      value.trim() !== ""
        ? ""
        : "Please enter a role."
    );

    if (!firstNameValid || !roleValid) {
      return;
    }

    try {
      // Retrieve the Clerk authentication token
      const token = await getToken();

      if (!token) {
        role.setMessage("Please sign in to add an organization member.");
        return;
      }

      // Send person information and authentication token
      const result = await organizationService.createPerson(
        firstName.value,
        lastName.value,
        role.value,
        token
      );

      // Show errors returned by the service
      if (!result.success) {
        firstName.setMessage(result.errors?.firstName ?? "");
        role.setMessage(result.errors?.role ?? "");
        return;
      }

      // Clear the inputs after adding a person
      firstName.reset();
      lastName.reset();
      role.reset();

      // Update the Organization page
      onPersonAdded();
    } catch {
      role.setMessage("Unable to add organization member.");
    }
  };

  return {
    firstName,
    lastName,
    role,
    handleSubmit,
  };
}