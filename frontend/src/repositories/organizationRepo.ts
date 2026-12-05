import type { Role } from "../types";

const API_URL = `${import.meta.env.VITE_API_URL}/api/organization`;

export const organizationRepo = {
  // Get all organization members from the back-end
  async getAll(): Promise<Role[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch organization members.");
    }

    return response.json();
  },

  // Add an organization member using Clerk authentication
  async create(person: Role, token: string): Promise<Role> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(person),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.errors?.firstName ||
        result.errors?.role ||
        result.errors?.general ||
        result.message ||
        "Failed to create organization member."
      );
    }

    return result.person;
  },
};