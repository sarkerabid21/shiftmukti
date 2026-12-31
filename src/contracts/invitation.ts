import type {
  ID,
  BaseEntity,
  TimeRange,
  ISODateTime,
} from "./common";

import type { BenefitPreference } from "./benefit";

export type InvitationStatus =
  | "PENDING"
  | "ACCEPTED"
  | "DECLINED"
  | "COUNTERED"
  | "EXPIRED"
  | "CANCELLED";

export type DeclineReason =
  | "WORKLOAD"
  | "SCHEDULE_CONFLICT"
  | "PERSONAL_COMMITMENT"
  | "REST_REQUIREMENT"
  | "BENEFIT_NOT_SUITABLE"
  | "NOT_WILLING"
  | "PREFER_NOT_TO_DISCLOSE"
  | "OTHER";

export interface CoverageInvitation
  extends BaseEntity, TimeRange {
  leaveRequestId: ID;
  coveragePlanId: ID;
  coverageSlotId: ID;
  employeeId: ID;
  dutyId: ID;
  dutyName: string;
  durationMinutes: number;
  requiresOvertime: boolean;
  availableBenefits: BenefitPreference[];
  status: InvitationStatus;
  expiresAt: ISODateTime;
  respondedAt?: ISODateTime;
}

export type InvitationResponseInput =
  | {
      action: "ACCEPT";
      benefitPreference: BenefitPreference;
    }
  | {
      action: "DECLINE";
      declineReason: DeclineReason;
    }
  | {
      action: "COUNTER";
      startAt: ISODateTime;
      endAt: ISODateTime;
      benefitPreference: BenefitPreference;
    };

export interface InvitationResponse extends BaseEntity {
  invitationId: ID;
  employeeId: ID;
  response: InvitationResponseInput;
  respondedAt: ISODateTime;
}