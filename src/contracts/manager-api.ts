import type {
  ID,
  CurrentUser,
  TimeRange,
} from "./common";

import type {
  Employee,
  Department,
  JobPosition,
  Skill,
} from "./employee";

import type { Duty } from "./duty";

import type {
  Shift,
  ShiftAssignment,
  CompanyPolicy,
} from "./shift";

import type {
  LeaveRequest,
  LeaveStatusHistory,
} from "./leave";

import type {
  CoveragePlan,
  CoverageGapTicket,
  CoverageStrategy,
} from "./coverage";

import type { CoverageInvitation } from "./invitation";

import type { DutyCompletion } from "./benefit";

export interface ManagerDashboardData {
  user: CurrentUser;
  summary: {
    totalEmployees: number;
    activeEmployees: number;
    pendingLeaveRequests: number;
    activeCoveragePlans: number;
    unresolvedGaps: number;
    pendingApprovals: number;
    averageCoveragePercentage: number;
  };
  recentLeaveRequests: LeaveRequest[];
  activeCoveragePlans: CoveragePlan[];
  openGapTickets: CoverageGapTicket[];
}

export interface ManagerTeamData {
  employees: Employee[];
  departments: Department[];
  jobPositions: JobPosition[];
  skills: Skill[];
}

export interface ManagerDutyData {
  duties: Duty[];
  departments: Department[];
  skills: Skill[];
}

export interface CreateDutyInput {
  departmentId: ID;
  name: string;
  description?: string;
  requiredSkillIds: ID[];
  priority: Duty["priority"];
  minimumEmployees: number;
  isSplittable: boolean;
  isReschedulable: boolean;
}

export interface ManagerRosterData {
  shifts: Shift[];
  assignments: ShiftAssignment[];
  employees: Employee[];
  duties: Duty[];
  policy: CompanyPolicy;
}

export interface CreateShiftInput extends TimeRange {
  departmentId: ID;
  name: string;
}

export interface CreateAssignmentInput extends TimeRange {
  shiftId: ID;
  employeeId: ID;
  dutyId: ID;
}

export interface ManagerLeaveDetails {
  leaveRequest: LeaveRequest;
  employee: Employee;
  coveragePlan: CoveragePlan | null;
  invitations: CoverageInvitation[];
  history: LeaveStatusHistory[];
}

export interface ManagerCoverageDetails {
  plan: CoveragePlan;
  invitations: CoverageInvitation[];
  employees: Employee[];
}

export interface PlanVersion {
  coveragePlanId: ID;
  expectedVersion: number;
}

export type ManagerApprovalInput = {
  leaveRequestId: ID;
  decision: "APPROVE" | "DECLINE";
  reason?: string;
} & (PlanVersion | { coveragePlanId: null; expectedVersion?: never });

export interface ManagerApprovalResult {
  leaveRequest: LeaveRequest;
  coveragePlan: CoveragePlan | null;
  updatedAssignments: ShiftAssignment[];
  message: string;
}

export type GapResolutionAction =
  | "RETRY_OPTIMIZATION"
  | "APPROVE_WITH_GAP"
  | "PROPOSE_PARTIAL_LEAVE"
  | "PROPOSE_ALTERNATIVE_TIME"
  | "DECLINE_WITH_REASON";

export interface ResolveGapInput extends PlanVersion {
  action: GapResolutionAction;
  reason: string;
  proposedTime?: TimeRange;
}

export interface ResolveGapResult {
  ticket: CoverageGapTicket;
  leaveRequest: LeaveRequest;
  coveragePlan: CoveragePlan | null;
  message: string;
}

export interface VerifyDutyCompletionInput extends PlanVersion {
  coverageSlotId: ID;
  actualWorkedMinutes: number;
  status: "VERIFIED" | "DISPUTED";
}

export interface VerifyDutyCompletionResult {
  completion: DutyCompletion;
  message: string;
}

export interface ManagerAnalyticsData {
  totalLeaveRequests: number;
  approvedLeaveRequests: number;
  averageCoveragePercentage: number;
  totalOvertimeMinutes: number;
  unresolvedGapCount: number;

  strategyBreakdown: {
    strategy: CoverageStrategy;
    count: number;
  }[];

  departmentCoverage: {
    departmentId: ID;
    departmentName: string;
    requiredMinutes: number;
    confirmedMinutes: number;
    coveragePercentage: number;
  }[];

  workloadDistribution: {
    employeeId: ID;
    employeeName: string;
    scheduledMinutes: number;
    overtimeMinutes: number;
  }[];
}
