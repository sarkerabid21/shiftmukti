import type {
  ID,
  BaseEntity,
  TimeRange,
  ISODateTime,
} from "./common";

export type CoverageStrategy =
  | "DIRECT"
  | "SPLIT"
  | "REMATCH"
  | "REDISTRIBUTION"
  | "SKILL_DOMINO"
  | "TASK_RESCHEDULE"
  | "UNRESOLVED";

export type CoverageSlotStatus =
  | "PROPOSED"
  | "INVITED"
  | "ACCEPTED"
  | "DECLINED"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export type CoveragePlanStatus =
  | "DRAFT"
  | "AWAITING_RESPONSES"
  | "PARTIALLY_CONFIRMED"
  | "FULLY_CONFIRMED"
  | "APPROVED"
  | "UNRESOLVED"
  | "SUPERSEDED"
  | "CANCELLED";

export interface CoverageSlot
  extends BaseEntity, TimeRange {
  coveragePlanId: ID;
  employeeId: ID;
  dutyId: ID;
  originalAssignmentId: ID;
  durationMinutes: number;
  status: CoverageSlotStatus;
  requiresOvertime: boolean;
}

export interface CoverageGap extends TimeRange {
  dutyId: ID;
  originalAssignmentId: ID;
  requiredEmployees: number;
  uncoveredMinutes: number;
}

export interface AssignmentChange {
  id: ID;
  originalAssignmentId: ID;
  fromEmployeeId: ID;
  toEmployeeId: ID;
  dutyId: ID;
  originalTime: TimeRange;
  proposedTime: TimeRange;
  requiresConsent: boolean;
}

export interface CoveragePlan extends BaseEntity {
  leaveRequestId: ID;
  version: number;
  strategy: CoverageStrategy;
  status: CoveragePlanStatus;
  requiredMinutes: number;
  proposedMinutes: number;
  confirmedMinutes: number;
  uncoveredMinutes: number;
  coveragePercentage: number;
  rematchAttempts: number;
  slots: CoverageSlot[];
  gaps: CoverageGap[];
  assignmentChanges: AssignmentChange[];
}

export interface MatchCandidate {
  employeeId: ID;
  employeeName: string;
  matchedSkillIds: ID[];
  availableMinutes: number;
  currentDailyWorkMinutes: number;
  currentWeeklyWorkMinutes: number;
  requiresOvertime: boolean;
  score: number;
  reasons: string[];
}

export interface GenerateCoverageInput {
  leaveRequestId: ID;
}

export interface RecoverCoverageInput {
  leaveRequestId: ID;
  coveragePlanId: ID;
  expectedVersion: number;
}

export interface OptimizerResult {
  plan: CoveragePlan;
  candidates: MatchCandidate[];
  warnings: string[];
  generatedAt: ISODateTime;
}

export type GapTicketStatus =
  | "OPEN"
  | "UNDER_REVIEW"
  | "RESOLVED";

export interface CoverageGapTicket extends BaseEntity {
  leaveRequestId: ID;
  coveragePlanId: ID;
  assignedManagerId: ID;
  uncoveredMinutes: number;
  gaps: CoverageGap[];
  attemptedStrategies: CoverageStrategy[];
  status: GapTicketStatus;
  resolution?: string;
  resolvedAt?: ISODateTime;
}