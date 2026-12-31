import { serializeManagerLeave } from "@/contracts";
import type {
  OwnLeaveRequest,
  LeaveStatusHistory,
} from "@/contracts";

import { mockBase } from "./company";
import { demoTime } from "./shifts";

export const mockLeaveRequests: OwnLeaveRequest[] = [
  {
    ...mockBase,
    id: "leave-001",
    updatedAt: "2026-12-31T09:30:00+06:00",
    employeeId: "emp-002",
    managerId: "emp-001",

    affectedAssignmentIds: ["assignment-001"],

    startAt: demoTime("10:00"),
    endAt: demoTime("14:00"),

    category: "PERSONAL",
    privateNote: "Personal appointment",

    requestedMinutes: 240,
    requiredCoverageMinutes: 240,
    confirmedCoverageMinutes: 180,

    allowPartial: false,
    allowAlternativeTime: false,

    status: "RECOVERY_REQUIRED",
    currentCoveragePlanId: "plan-001",
  },
];

export const mockLeaveHistory: LeaveStatusHistory[] = [
  {
    id: "history-001",
    leaveRequestId: "leave-001",
    previousStatus: null,
    newStatus: "PENDING",
    changedBy: "user-002",
    changedAt: "2026-12-31T09:00:00+06:00",
    note: "Leave request submitted",
  },
  {
    id: "history-002",
    leaveRequestId: "leave-001",
    previousStatus: "PENDING",
    newStatus: "MATCHING",
    changedBy: "user-001",
    changedAt: "2026-12-31T09:05:00+06:00",
    note: "Coverage matching initiated",
  },
  {
    id: "history-003",
    leaveRequestId: "leave-001",
    previousStatus: "MATCHING",
    newStatus: "AWAITING_RESPONSES",
    changedBy: "user-001",
    changedAt: "2026-12-31T09:06:00+06:00",
    note: "Coverage invitations sent",
  },
  {
    id: "history-004",
    leaveRequestId: "leave-001",
    previousStatus: "AWAITING_RESPONSES",
    newStatus: "RECOVERY_REQUIRED",
    changedBy: "user-001",
    changedAt: "2026-12-31T09:30:00+06:00",
    note: "One invitation declined. Recovery required.",
  },
];
export const mockManagerLeaveRequests = mockLeaveRequests.map(serializeManagerLeave);
