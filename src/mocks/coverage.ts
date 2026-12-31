import type {
  CoveragePlan,
  CoverageSlot,
  CoverageGapTicket,
} from "@/contracts";

import { mockBase } from "./company";
import { demoTime } from "./shifts";

export const mockCoverageSlots: CoverageSlot[] = [
  {
    ...mockBase,
    id: "slot-001",
    createdAt: "2026-12-31T09:05:00+06:00",
    updatedAt: "2026-12-31T09:15:00+06:00",
    coveragePlanId: "plan-001",
    employeeId: "emp-003",
    dutyId: "duty-001",
    originalAssignmentId: "assignment-001",
    startAt: demoTime("10:00"),
    endAt: demoTime("11:00"),
    durationMinutes: 60,
    status: "ACCEPTED",
    requiresOvertime: false,
  },
  {
    ...mockBase,
    id: "slot-002",
    createdAt: "2026-12-31T09:05:00+06:00",
    updatedAt: "2026-12-31T09:20:00+06:00",
    coveragePlanId: "plan-001",
    employeeId: "emp-004",
    dutyId: "duty-001",
    originalAssignmentId: "assignment-001",
    startAt: demoTime("11:00"),
    endAt: demoTime("12:00"),
    durationMinutes: 60,
    status: "ACCEPTED",
    requiresOvertime: false,
  },
  {
    ...mockBase,
    id: "slot-003",
    createdAt: "2026-12-31T09:05:00+06:00",
    updatedAt: "2026-12-31T09:30:00+06:00",
    coveragePlanId: "plan-001",
    employeeId: "emp-005",
    dutyId: "duty-001",
    originalAssignmentId: "assignment-001",
    startAt: demoTime("12:00"),
    endAt: demoTime("13:00"),
    durationMinutes: 60,
    status: "DECLINED",
    requiresOvertime: false,
  },
  {
    ...mockBase,
    id: "slot-004",
    createdAt: "2026-12-31T09:05:00+06:00",
    updatedAt: "2026-12-31T09:25:00+06:00",
    coveragePlanId: "plan-001",
    employeeId: "emp-007",
    dutyId: "duty-001",
    originalAssignmentId: "assignment-001",
    startAt: demoTime("13:00"),
    endAt: demoTime("14:00"),
    durationMinutes: 60,
    status: "ACCEPTED",
    requiresOvertime: false,
  },
];

export const mockCoveragePlans: CoveragePlan[] = [
  {
    ...mockBase,
    id: "plan-001",
    createdAt: "2026-12-31T09:05:00+06:00",
    updatedAt: "2026-12-31T09:30:00+06:00",
    leaveRequestId: "leave-001",
    version: 1,
    strategy: "SPLIT",
    status: "PARTIALLY_CONFIRMED",
    requiredMinutes: 240,
    proposedMinutes: 240,
    confirmedMinutes: 180,
    uncoveredMinutes: 60,
    coveragePercentage: 75,
    rematchAttempts: 0,
    slots: mockCoverageSlots,
    gaps: [
      {
        dutyId: "duty-001",
        originalAssignmentId: "assignment-001",
        startAt: demoTime("12:00"),
        endAt: demoTime("13:00"),
        requiredEmployees: 1,
        uncoveredMinutes: 60,
      },
    ],
    assignmentChanges: [],
  },
];

export const mockGapTickets: CoverageGapTicket[] = [];