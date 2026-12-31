import { describe, expect, it, vi } from "vitest";
import {
  availabilitySchema, completionSchema, createLeaveSchema, managerApprovalSchema,
  matchesCurrentPlan, optimizerGenerateSchema, optimizerRecoverySchema,
  resolveGapSchema, respondInvitationSchema, serializeManagerLeave,
} from "@/contracts";
import { managesEmployee } from "@/lib/auth";
import { getMockUser } from "@/lib/auth/mock-session";
import {
  mockBenefitWallet, mockBenefitWallets, mockCoverageSlots, mockCurrentManager,
  mockCurrentEmployee, mockEmployees, mockInvitationResponses, mockInvitations,
  mockLeaveRequests, mockManagerLeaveRequests, mockLeaveHistory, mockCoveragePlans,
} from "@/mocks";

const id = "af1d27c2-e953-4fa6-9d71-ea3c88a454fc";
const plan = { coveragePlanId: id, expectedVersion: 1 };
const range = { startAt: "2027-01-05T10:00:00+06:00", endAt: "2027-01-05T14:00:00+06:00" };

describe("Shared boundaries", () => {
  it("restricts managers to direct reports in the same organization", () => {
    const report = mockEmployees[1];
    expect(managesEmployee(mockCurrentManager, report)).toBe(true);
    expect(managesEmployee(null, report)).toBe(false);
    expect(managesEmployee(mockCurrentEmployee, { ...report, id: "other", managerId: report.id })).toBe(false);
    expect(managesEmployee(mockCurrentManager, { ...report, managerId: null })).toBe(false);
    expect(managesEmployee(mockCurrentManager, { ...report, organizationId: "other" })).toBe(false);
  });

  it("projects only public leave fields without modifying the owner's record", () => {
    const own = mockLeaveRequests[0];
    const extra = { ...own, internal: "hidden" };
    expect(serializeManagerLeave(extra)).not.toHaveProperty("internal");
    expect(mockManagerLeaveRequests[0]).not.toHaveProperty("privateNote");
    expect(own.privateNote).toBeTruthy();
    expect(JSON.stringify(mockManagerLeaveRequests)).not.toContain(own.privateNote);
  });

  it("rejects production mock sessions", () => {
    vi.stubEnv("NODE_ENV", "production");
    try {
      expect(() => getMockUser("MANAGER")).toThrow(/development/);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("checks time ordering, offsets, explicit flags and unexpected identity fields", () => {
    const leave = { ...range, category: "PERSONAL", allowPartial: false, allowAlternativeTime: false };
    expect(createLeaveSchema.safeParse(leave).success).toBe(true);
    for (const change of [{ employeeId: id }, { allowPartial: "false" },
      { endAt: range.startAt }, { startAt: "2027-01-05T10:00:00" }]) {
      expect(createLeaveSchema.safeParse({ ...leave, ...change }).success).toBe(false);
    }
    expect(availabilitySchema.safeParse({ ...range, status: "AVAILABLE" }).success).toBe(true);
  });

  it("requires explicit plan state and compares both identity and revision", () => {
    const decision = { leaveRequestId: id, decision: "APPROVE" };
    const current = { id, version: 1 };
    for (const change of [{}, { coveragePlanId: id }, { ...plan, expectedVersion: 0 },
      { ...plan, expectedVersion: 1.5 }, { ...plan, coveragePlanId: null }]) {
      expect(managerApprovalSchema.safeParse({ ...decision, ...change }).success).toBe(false);
    }
    const absent = managerApprovalSchema.parse({ ...decision, coveragePlanId: null });
    expect(matchesCurrentPlan(absent, null)).toBe(true);
    expect(matchesCurrentPlan(absent, current)).toBe(false);
    const approved = managerApprovalSchema.parse({ ...decision, ...plan });
    expect(matchesCurrentPlan(approved, current)).toBe(true);
    expect(matchesCurrentPlan(approved, { id, version: 2 })).toBe(false);
    expect(matchesCurrentPlan(approved, { ...current, id: "another" })).toBe(false);
    expect(matchesCurrentPlan(approved, null)).toBe(false);
  });

  it("validates invitation branches and gap proposals", () => {
    const counter = { ...plan, ...range, action: "COUNTER", benefitPreference: "TIME_CREDIT" };
    expect(respondInvitationSchema.safeParse(counter).success).toBe(true);
    expect(respondInvitationSchema.safeParse({ ...counter, endAt: range.startAt }).success).toBe(false);
    expect(respondInvitationSchema.safeParse({ action: "DECLINE", declineReason: "OTHER" }).success).toBe(false);
    const proposal = { ...plan, action: "PROPOSE_PARTIAL_LEAVE", reason: "Gap" };
    expect(resolveGapSchema.safeParse(proposal).success).toBe(false);
    expect(resolveGapSchema.safeParse({ ...proposal, proposedTime: range }).success).toBe(true);
  });

  it("rejects fixture IDs, unversioned recovery and negative work", () => {
    expect(optimizerGenerateSchema.safeParse({ leaveRequestId: "leave-001" }).success).toBe(false);
    expect(optimizerRecoverySchema.safeParse({ leaveRequestId: id, coveragePlanId: id }).success).toBe(false);
    expect(completionSchema.safeParse({ ...plan, coverageSlotId: id, status: "VERIFIED",
      actualWorkedMinutes: -1 }).success).toBe(false);
  });

  it("keeps slot, invitation and response identities and timestamps aligned", () => {
    for (const slot of mockCoverageSlots) {
      const invite = mockInvitations.find(item => item.coverageSlotId === slot.id)!;
      const replies = mockInvitationResponses.filter(item => item.invitationId === invite.id);
      expect(replies).toHaveLength(1);
      expect(invite.status).toBe(slot.status);
      expect(invite.employeeId).toBe(slot.employeeId);
      expect(replies[0].employeeId).toBe(slot.employeeId);
      expect(replies[0].response.action).toBe(slot.status === "DECLINED" ? "DECLINE" : "ACCEPT");
      expect(replies[0].respondedAt).toBe(invite.respondedAt);
      expect(invite.updatedAt).toBe(slot.updatedAt);
      expect(Date.parse(slot.updatedAt)).toBeGreaterThan(Date.parse(invite.createdAt));
    }
    expect(mockLeaveRequests[0].updatedAt).toBe(mockLeaveHistory.at(-1)?.changedAt);
    expect(mockCoveragePlans[0].updatedAt).toBe(mockLeaveRequests[0].updatedAt);
    expect(mockBenefitWallet).toBe(mockBenefitWallets.find(w => w.employeeId === "emp-002"));
  });
});
