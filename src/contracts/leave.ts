import type {
  ID,
  BaseEntity,
  TimeRange,
  ISODateTime,
} from "./common";

export type LeaveCategory =
  | "PERSONAL"
  | "MEDICAL"
  | "EMERGENCY"
  | "OTHER";

export type LeaveStatus =
  | "PENDING"
  | "MATCHING"
  | "AWAITING_RESPONSES"
  | "RECOVERY_REQUIRED"
  | "READY_FOR_APPROVAL"
  | "UNRESOLVED"
  | "APPROVED"
  | "DECLINED"
  | "CANCELLED";

export interface CreateLeaveInput extends TimeRange {
  category: LeaveCategory;
  privateNote?: string;
  allowPartial: boolean;
  allowAlternativeTime: boolean;
}

export interface LeaveRequest
  extends BaseEntity, TimeRange {
  employeeId: ID;
  managerId: ID;
  affectedAssignmentIds: ID[];
  category: LeaveCategory;
  requestedMinutes: number;
  requiredCoverageMinutes: number;
  confirmedCoverageMinutes: number;
  allowPartial: boolean;
  allowAlternativeTime: boolean;
  status: LeaveStatus;
  currentCoveragePlanId?: ID;
  resolvedAt?: ISODateTime;
}

export interface OwnLeaveRequest extends LeaveRequest {
  privateNote?: string;
}

export interface LeaveStatusHistory {
  id: ID;
  leaveRequestId: ID;
  previousStatus: LeaveStatus | null;
  newStatus: LeaveStatus;
  changedBy: ID;
  changedAt: ISODateTime;
  note?: string;
}

export interface LeaveDecisionInput {
  decision: "APPROVE" | "DECLINE";
  reason?: string;
}
// A narrower TypeScript annotation alone does not remove private fields.
export function serializeManagerLeave(leave: LeaveRequest): LeaveRequest {
  const {
    id, organizationId, createdAt, updatedAt, employeeId, managerId,
    startAt, endAt, affectedAssignmentIds, category, requestedMinutes,
    requiredCoverageMinutes, confirmedCoverageMinutes, allowPartial,
    allowAlternativeTime, status, currentCoveragePlanId, resolvedAt,
  } = leave;
  return {
    id, organizationId, createdAt, updatedAt, employeeId, managerId,
    startAt, endAt, affectedAssignmentIds: [...affectedAssignmentIds],
    category, requestedMinutes, requiredCoverageMinutes, confirmedCoverageMinutes,
    allowPartial, allowAlternativeTime, status, currentCoveragePlanId, resolvedAt,
  };
}
