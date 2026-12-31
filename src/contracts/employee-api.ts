import type {
  ID,
  CurrentUser,
  ISODateTime,
} from "./common";

import type {
  Employee,
  Department,
  JobPosition,
  Skill,
} from "./employee";

import type {
  Shift,
  ShiftAssignment,
  EmployeeAvailability,
} from "./shift";

import type { Duty } from "./duty";

import type {
  OwnLeaveRequest,
  LeaveStatusHistory,
} from "./leave";

import type {
  CoverageInvitation,
  InvitationResponse,
} from "./invitation";

import type { BenefitWallet } from "./benefit";

export interface EmployeeDashboardData {
  user: CurrentUser;
  employee: Employee;
  upcomingAssignments: ShiftAssignment[];
  activeLeaveRequests: OwnLeaveRequest[];
  pendingInvitations: CoverageInvitation[];
  benefitWallet: BenefitWallet;
  summary: {
    scheduledMinutesToday: number;
    pendingLeaveCount: number;
    pendingInvitationCount: number;
    timeCreditMinutes: number;
    swapPriorityPoints: number;
  };
}

export interface EmployeeProfileData {
  employee: Employee;
  department: Department;
  jobPosition: JobPosition;
  skills: Skill[];
  managerName: string | null;
}

export interface EmployeeScheduleData {
  shifts: Shift[];
  assignments: ShiftAssignment[];
  duties: Duty[];
}

export interface EmployeeLeaveDetails {
  leaveRequest: OwnLeaveRequest;
  history: LeaveStatusHistory[];
  coveragePercentage: number;
  confirmedMinutes: number;
  uncoveredMinutes: number;
}

export interface EmployeeAvailabilityData {
  availability: EmployeeAvailability[];
}

export interface EmployeeInvitationData {
  invitations: CoverageInvitation[];
}

export interface RespondInvitationResult {
  invitation: CoverageInvitation;
  response: InvitationResponse;
  message: string;
}

export type NotificationType =
  | "LEAVE_UPDATE"
  | "COVERAGE_INVITATION"
  | "INVITATION_UPDATE"
  | "SCHEDULE_UPDATE"
  | "BENEFIT_UPDATE"
  | "SYSTEM";

export interface EmployeeNotification {
  id: ID;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: ISODateTime;
  relatedEntityId?: ID;
}

export interface EmployeeHistoryData {
  leaveRequests: OwnLeaveRequest[];
  invitationResponses: InvitationResponse[];
  completedAssignments: ShiftAssignment[];
}