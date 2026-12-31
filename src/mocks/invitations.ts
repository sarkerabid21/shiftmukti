import type { CoverageInvitation, InvitationResponse } from "@/contracts";
import { mockBase } from "./company";
import { mockCoverageSlots } from "./coverage";

export const mockInvitations: CoverageInvitation[] = mockCoverageSlots.map(slot => {
  if (slot.status !== "ACCEPTED" && slot.status !== "DECLINED") {
    throw new Error("Expected a resolved demo invitation for " + slot.id);
  }
  return {
    ...mockBase,
    id: slot.id.replace(/^slot-/, "invitation-"),
    leaveRequestId: "leave-001",
    coveragePlanId: slot.coveragePlanId,
    coverageSlotId: slot.id,
    employeeId: slot.employeeId,
    dutyId: slot.dutyId,
    dutyName: "Customer Call Support",
    startAt: slot.startAt,
    endAt: slot.endAt,
    durationMinutes: slot.durationMinutes,
    requiresOvertime: slot.requiresOvertime,
    availableBenefits: ["REGULAR_DUTY", "TIME_CREDIT", "SWAP_PRIORITY"],
    status: slot.status,
    expiresAt: "2027-01-04T18:00:00+06:00",
    createdAt: "2026-12-31T09:06:00+06:00",
    updatedAt: slot.updatedAt,
    respondedAt: slot.updatedAt,
  };
});

export const mockInvitationResponses: InvitationResponse[] = mockInvitations.map(invitation => ({
  ...mockBase,
  id: invitation.id.replace(/^invitation-/, "response-"),
  invitationId: invitation.id,
  employeeId: invitation.employeeId,
  response: invitation.status === "DECLINED"
    ? { action: "DECLINE", declineReason: "PERSONAL_COMMITMENT" }
    : {
        action: "ACCEPT",
        benefitPreference: invitation.coverageSlotId === "slot-002" ? "SWAP_PRIORITY" : "TIME_CREDIT",
      },
  respondedAt: invitation.updatedAt,
  createdAt: invitation.updatedAt,
  updatedAt: invitation.updatedAt,
}));
