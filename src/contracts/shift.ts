import type {
  ID,
  BaseEntity,
  TimeRange,
} from "./common";

export type ShiftStatus =
  | "SCHEDULED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type AssignmentStatus =
  | "SCHEDULED"
  | "REASSIGNED"
  | "COMPLETED"
  | "CANCELLED";

export interface Shift extends BaseEntity, TimeRange {
  departmentId: ID;
  name: string;
  status: ShiftStatus;
}

export interface ShiftAssignment
  extends BaseEntity, TimeRange {
  shiftId: ID;
  employeeId: ID;
  dutyId: ID;
  status: AssignmentStatus;
}

export type AvailabilityStatus =
  | "AVAILABLE"
  | "UNAVAILABLE"
  | "PREFERRED";

export interface EmployeeAvailability
  extends BaseEntity, TimeRange {
  employeeId: ID;
  status: AvailabilityStatus;
}

export interface UpdateAvailabilityInput
  extends TimeRange {
  status: AvailabilityStatus;
}

export interface CompanyPolicy extends BaseEntity {
  normalDailyWorkMinutes?: number;
  normalWeeklyWorkMinutes?: number;
  // Hard policy ceilings, independent of ordinary hours.
  maxDailyWorkMinutes: number;
  maxWeeklyWorkMinutes: number;
  minimumRestMinutes: number;
  minimumLeaveMinutes: number;
  coverageSlotMinutes: number;
  maxRematchAttempts: number;
  allowVoluntaryOvertime: boolean;
  allowCrossDepartmentCoverage: boolean;
  allowCounterOffers: boolean;
  allowTimeCredit: boolean;
  allowSwapPriority: boolean;
}