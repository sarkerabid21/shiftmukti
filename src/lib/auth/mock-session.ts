import type {
  CurrentUser,
  UserRole,
} from "@/contracts";

import {
  mockCurrentEmployee,
  mockCurrentManager,
} from "@/mocks/employees";

/**
 * Development UI preview only.
 * Never use for API authorization.
 */

export function getMockUser(
  role: UserRole
): CurrentUser {
  if (process.env.NODE_ENV !== "development") {
    throw new Error(
      "Mock identity is only available in development."
    );
  }

  const user =
    role === "MANAGER"
      ? mockCurrentManager
      : mockCurrentEmployee;

  return { ...user };
}