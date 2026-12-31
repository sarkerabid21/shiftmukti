export type ID = string;

export type ISODateTime = string;

export type UserRole = "MANAGER" | "EMPLOYEE";

export type EmploymentStatus = "ACTIVE" | "INACTIVE";

export interface CurrentUser {
  userId: ID;
  employeeId: ID;
  organizationId: ID;
  name: string;
  role: UserRole;
}

export interface BaseEntity {
  id: ID;
  organizationId: ID;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

export interface TimeRange {
  startAt: ISODateTime;
  endAt: ISODateTime;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export type ApiResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: ApiError;
    };

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: Pagination;
}
export const API_ERROR_STATUS = {
  INVALID_INPUT: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  STALE_PLAN_VERSION: 409,
  STATE_CONFLICT: 409,
  POLICY_VIOLATION: 422,
  INTERNAL_ERROR: 500,
} as const;

export type ApiErrorCode = keyof typeof API_ERROR_STATUS;
