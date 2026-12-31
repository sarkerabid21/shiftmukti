import type {
  ID,
  ISODateTime,
} from "./common";

import type {
  CoveragePlan,
  CoverageStrategy,
  CoverageGap,
  MatchCandidate,
} from "./coverage";

export interface OptimizerMatchInput {
  leaveRequestId: ID;
}

export interface OptimizerMatchResult {
  leaveRequestId: ID;
  candidates: MatchCandidate[];
  gaps: CoverageGap[];
  evaluatedAt: ISODateTime;
}

export interface OptimizerGenerateInput {
  leaveRequestId: ID;
  preferredStrategy?: CoverageStrategy;
}

export interface OptimizerRecoveryInput {
  leaveRequestId: ID;
  coveragePlanId: ID;
  expectedVersion: number;
}

export type ValidationIssueCode =
  | "SKILL_MISMATCH"
  | "SCHEDULE_OVERLAP"
  | "EMPLOYEE_UNAVAILABLE"
  | "DAILY_WORK_LIMIT"
  | "WEEKLY_WORK_LIMIT"
  | "INSUFFICIENT_REST"
  | "CONSENT_REQUIRED"
  | "POLICY_VIOLATION"
  | "UNCOVERED_GAP"
  | "STALE_PLAN_VERSION";

export interface ValidationIssue {
  code: ValidationIssueCode;
  message: string;
  employeeId?: ID;
  coverageSlotId?: ID;
  severity: "ERROR" | "WARNING";
}

export interface OptimizerValidationInput {
  coveragePlanId: ID;
  expectedVersion: number;
}

export interface OptimizerValidationResult {
  isValid: boolean;
  coveragePlanId: ID;
  version: number;
  issues: ValidationIssue[];
  validatedAt: ISODateTime;
}

export interface OptimizerActionResult {
  plan: CoveragePlan;
  previousCoveragePercentage: number;
  currentCoveragePercentage: number;
  remainingGaps: CoverageGap[];
  warnings: string[];
  message: string;
}