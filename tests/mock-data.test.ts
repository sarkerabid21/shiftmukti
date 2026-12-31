import { describe, it, expect } from "vitest";

import {
  mockEmployees,
  mockDepartments,
  mockSkills,
  mockJobPositions,
  mockDuties,
  mockShifts,
  mockShiftAssignments,
  mockLeaveRequests,
  mockCoveragePlans,
  mockCoverageSlots,
  mockInvitations,
  mockBenefitWallets,
} from "@/mocks";

describe("Shared Mock Data", () => {
  it("contains one manager and eight employees", () => {
    expect(
      mockEmployees.filter(
        (employee) => employee.role === "MANAGER"
      )
    ).toHaveLength(1);

    expect(
      mockEmployees.filter(
        (employee) => employee.role === "EMPLOYEE"
      )
    ).toHaveLength(8);
  });

  it("references valid departments and job positions", () => {
    for (const employee of mockEmployees) {
      expect(
        mockDepartments.some(
          (department) =>
            department.id === employee.departmentId
        )
      ).toBe(true);

      expect(
        mockJobPositions.some(
          (job) => job.id === employee.jobPositionId
        )
      ).toBe(true);
    }
  });

  it("references valid employee skills", () => {
    for (const employee of mockEmployees) {
      for (const skill of employee.skills) {
        expect(
          mockSkills.some(
            (item) => item.id === skill.skillId
          )
        ).toBe(true);
      }
    }
  });

  it("references valid shift assignments", () => {
    for (const assignment of mockShiftAssignments) {
      expect(
        mockEmployees.some(
          (employee) =>
            employee.id === assignment.employeeId
        )
      ).toBe(true);

      expect(
        mockDuties.some(
          (duty) => duty.id === assignment.dutyId
        )
      ).toBe(true);

      expect(
        mockShifts.some(
          (shift) => shift.id === assignment.shiftId
        )
      ).toBe(true);

      expect(
        Date.parse(assignment.endAt)
      ).toBeGreaterThan(
        Date.parse(assignment.startAt)
      );
    }
  });

  it("has a four-hour leave request", () => {
    const leave = mockLeaveRequests[0];

    const duration =
      (Date.parse(leave.endAt) -
        Date.parse(leave.startAt)) /
      60000;

    expect(duration).toBe(240);
    expect(leave.requestedMinutes).toBe(duration);
  });

  it("has consistent confirmed coverage", () => {
    const plan = mockCoveragePlans[0];

    const confirmedMinutes = mockCoverageSlots
      .filter((slot) => slot.status === "ACCEPTED")
      .reduce(
        (total, slot) => total + slot.durationMinutes,
        0
      );

    expect(confirmedMinutes).toBe(180);
    expect(plan.confirmedMinutes).toBe(confirmedMinutes);

    expect(plan.uncoveredMinutes).toBe(
      plan.requiredMinutes - confirmedMinutes
    );

    expect(plan.coveragePercentage).toBe(
      (confirmedMinutes / plan.requiredMinutes) * 100
    );
  });

  it("contains three accepted and one declined invitation", () => {
    expect(
      mockInvitations.filter(
        (invitation) => invitation.status === "ACCEPTED"
      )
    ).toHaveLength(3);

    expect(
      mockInvitations.filter(
        (invitation) => invitation.status === "DECLINED"
      )
    ).toHaveLength(1);
  });

  it("does not award benefits before duty completion", () => {
    for (const wallet of mockBenefitWallets) {
      expect(wallet.availableTimeCreditMinutes).toBe(0);
      expect(wallet.swapPriorityPoints).toBe(0);
      expect(wallet.pendingOvertimeAmount).toBe(0);
      expect(wallet.transactions).toHaveLength(0);
    }
  });
});