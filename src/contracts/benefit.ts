import type {
  ID,
  BaseEntity,
  ISODateTime,
} from "./common";

export type BenefitPreference =
  | "OVERTIME_PAY"
  | "TIME_CREDIT"
  | "SWAP_PRIORITY"
  | "REGULAR_DUTY";

export type BenefitType =
  | "OVERTIME_PAY"
  | "TIME_CREDIT"
  | "SWAP_PRIORITY";

export type BenefitStatus =
  | "PENDING"
  | "EARNED"
  | "REDEEMED"
  | "PAID"
  | "CANCELLED";

export type DutyCompletionStatus =
  | "PENDING"
  | "VERIFIED"
  | "DISPUTED";

export interface DutyCompletion extends BaseEntity {
  employeeId: ID;
  coverageSlotId: ID;
  actualWorkedMinutes: number;
  status: DutyCompletionStatus;
  verifiedBy?: ID;
  verifiedAt?: ISODateTime;
}

export interface BenefitTransaction extends BaseEntity {
  employeeId: ID;
  coverageSlotId: ID;
  dutyCompletionId?: ID;
  type: BenefitType;
  status: BenefitStatus;
  minutes?: number;
  amount?: number;
  currency?: string;
  points?: number;
  description: string;
  earnedAt?: ISODateTime;
  settledAt?: ISODateTime;
}

export interface BenefitWallet {
  employeeId: ID;
  availableTimeCreditMinutes: number;
  swapPriorityPoints: number;
  pendingOvertimeAmount: number;
  totalPaidOvertimeAmount: number;
  currency: string;
  transactions: BenefitTransaction[];
}