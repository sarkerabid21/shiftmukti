import type {
  CurrentUser,
  Employee,
  UserRole,
} from "@/contracts";

export function managesEmployee(
  user: CurrentUser | null,
  employee: Pick<Employee, "organizationId" | "managerId" | "id">
): boolean {
  return user?.role === "MANAGER" &&
    user.organizationId === employee.organizationId &&
    user.employeeId !== employee.id &&
    employee.managerId === user.employeeId;
}

export type Permission =
  | "VIEW_OWN_PROFILE"
  | "VIEW_OWN_SCHEDULE"
  | "CREATE_LEAVE"
  | "VIEW_OWN_LEAVES"
  | "UPDATE_AVAILABILITY"
  | "RESPOND_INVITATION"
  | "VIEW_OWN_BENEFITS"
  | "VIEW_OWN_HISTORY"
  | "VIEW_TEAM"
  | "MANAGE_DUTIES"
  | "MANAGE_ROSTER"
  | "VIEW_TEAM_LEAVES"
  | "RUN_OPTIMIZER"
  | "MANAGE_COVERAGE"
  | "RESOLVE_GAPS"
  | "APPROVE_LEAVE"
  | "VERIFY_DUTY_COMPLETION"
  | "VIEW_ANALYTICS";

export const ROLE_PERMISSIONS: Record<
  UserRole,
  readonly Permission[]
> = {
  EMPLOYEE: [
    "VIEW_OWN_PROFILE",
    "VIEW_OWN_SCHEDULE",
    "CREATE_LEAVE",
    "VIEW_OWN_LEAVES",
    "UPDATE_AVAILABILITY",
    "RESPOND_INVITATION",
    "VIEW_OWN_BENEFITS",
    "VIEW_OWN_HISTORY",
  ],

  MANAGER: [
    "VIEW_OWN_PROFILE",
    "VIEW_TEAM",
    "MANAGE_DUTIES",
    "MANAGE_ROSTER",
    "VIEW_TEAM_LEAVES",
    "RUN_OPTIMIZER",
    "MANAGE_COVERAGE",
    "RESOLVE_GAPS",
    "APPROVE_LEAVE",
    "VERIFY_DUTY_COMPLETION",
    "VIEW_ANALYTICS",
  ],
};

export function hasPermission(
  user: CurrentUser | null,
  permission: Permission
): boolean {
  if (!user) return false;

  return ROLE_PERMISSIONS[user.role].includes(
    permission
  );
}

export function hasRole(
  user: CurrentUser | null,
  role: UserRole
): boolean {
  return user?.role === role;
}

export function belongsToOrganization(
  user: CurrentUser | null,
  organizationId: string
): boolean {
  return user?.organizationId === organizationId;
}

export function isOwnEmployeeResource(
  user: CurrentUser | null,
  employeeId: string
): boolean {
  return user?.employeeId === employeeId;
}

export function getPortalPath(
  role: UserRole
): string {
  return role === "MANAGER"
    ? "/manager/dashboard"
    : "/employee/dashboard";
}
