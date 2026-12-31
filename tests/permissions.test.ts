import { describe, it, expect } from "vitest";

import {
  hasPermission,
  hasRole,
  belongsToOrganization,
  isOwnEmployeeResource,
  getPortalPath,
} from "@/lib/auth";

import {
  mockCurrentEmployee,
  mockCurrentManager,
} from "@/mocks/employees";

describe("Role and Permission System", () => {
  it("allows employees to apply for leave", () => {
    expect(
      hasPermission(mockCurrentEmployee, "CREATE_LEAVE")
    ).toBe(true);
  });

  it("prevents employees from approving leave", () => {
    expect(
      hasPermission(mockCurrentEmployee, "APPROVE_LEAVE")
    ).toBe(false);
  });

  it("allows managers to approve leave", () => {
    expect(
      hasPermission(mockCurrentManager, "APPROVE_LEAVE")
    ).toBe(true);
  });

  it("allows managers to run optimizer", () => {
    expect(
      hasPermission(mockCurrentManager, "RUN_OPTIMIZER")
    ).toBe(true);
  });

  it("rejects unauthenticated users", () => {
    expect(
      hasPermission(null, "CREATE_LEAVE")
    ).toBe(false);
  });

  it("verifies user role", () => {
    expect(
      hasRole(mockCurrentEmployee, "EMPLOYEE")
    ).toBe(true);
  });

  it("rejects cross-organization access", () => {
    expect(
      belongsToOrganization(
        mockCurrentEmployee,
        "another-org"
      )
    ).toBe(false);
  });

  it("rejects access to another employee's resource", () => {
    expect(
      isOwnEmployeeResource(
        mockCurrentEmployee,
        "emp-003"
      )
    ).toBe(false);
  });

  it("returns correct portal paths", () => {
    expect(getPortalPath("EMPLOYEE")).toBe(
      "/employee/dashboard"
    );

    expect(getPortalPath("MANAGER")).toBe(
      "/manager/dashboard"
    );
  });
});