import { z } from "zod";
import type { TimeRange } from "./common";
import type { InvitationResponseInput } from "./invitation";
import type { CreateLeaveInput } from "./leave";
import type { UpdateAvailabilityInput } from "./shift";
import type {
  ManagerApprovalInput, PlanVersion, ResolveGapInput, VerifyDutyCompletionInput,
} from "./manager-api";
import type { OptimizerGenerateInput, OptimizerRecoveryInput } from "./optimizer-api";

const id = z.uuid();
const timestamp = z.iso.datetime({ offset: true });
const range = { startAt: timestamp, endAt: timestamp };
const ordered = ({ startAt, endAt }: TimeRange) => Date.parse(startAt) < Date.parse(endAt);
const rangeError = "End must follow start";
const reason = z.string().trim().min(1);
const plan = { coveragePlanId: id, expectedVersion: z.int().positive() };

export const createLeaveSchema = z.strictObject({
  ...range,
  category: z.enum(["PERSONAL", "MEDICAL", "EMERGENCY", "OTHER"]),
  privateNote: z.string().optional(),
  allowPartial: z.boolean(),
  allowAlternativeTime: z.boolean(),
}).refine(ordered, rangeError) satisfies z.ZodType<CreateLeaveInput>;

export const availabilitySchema = z.strictObject({
  ...range, status: z.enum(["AVAILABLE", "UNAVAILABLE", "PREFERRED"]),
}).refine(ordered, rangeError) satisfies z.ZodType<UpdateAvailabilityInput>;

const benefitPreference = z.enum(["OVERTIME_PAY", "TIME_CREDIT", "SWAP_PRIORITY", "REGULAR_DUTY"]);
export type RespondInvitationInput = InvitationResponseInput & PlanVersion;

export const respondInvitationSchema = z.discriminatedUnion("action", [
  z.strictObject({ ...plan, action: z.literal("ACCEPT"), benefitPreference }),
  z.strictObject({
    ...plan, action: z.literal("DECLINE"),
    declineReason: z.enum(["WORKLOAD", "SCHEDULE_CONFLICT", "PERSONAL_COMMITMENT",
      "REST_REQUIREMENT", "BENEFIT_NOT_SUITABLE", "NOT_WILLING",
      "PREFER_NOT_TO_DISCLOSE", "OTHER"]),
  }),
  z.strictObject({ ...plan, action: z.literal("COUNTER"), ...range, benefitPreference })
    .refine(ordered, rangeError),
]) satisfies z.ZodType<RespondInvitationInput>;

export const planVersionSchema = z.strictObject(plan);
export const optimizerRecoverySchema = z.strictObject({
  ...plan, leaveRequestId: id,
}) satisfies z.ZodType<OptimizerRecoveryInput>;

export const optimizerGenerateSchema = z.strictObject({
  leaveRequestId: id, preferredStrategy: z.enum(["DIRECT", "SPLIT"]).optional(),
}) satisfies z.ZodType<OptimizerGenerateInput>;

const decision = {
  leaveRequestId: id, decision: z.enum(["APPROVE", "DECLINE"]), reason: reason.optional(),
};

// The transaction must also verify the current plan (including absence).
export const managerApprovalSchema = z.union([
  z.strictObject({ ...decision, ...plan }),
  z.strictObject({ ...decision, coveragePlanId: z.null() }),
]) satisfies z.ZodType<ManagerApprovalInput>;

export const resolveGapSchema = z.strictObject({
  ...plan, reason,
  action: z.enum(["RETRY_OPTIMIZATION", "APPROVE_WITH_GAP", "PROPOSE_PARTIAL_LEAVE",
    "PROPOSE_ALTERNATIVE_TIME", "DECLINE_WITH_REASON"]),
  proposedTime: z.strictObject(range).refine(ordered, rangeError).optional(),
}).refine(input => input.action.startsWith("PROPOSE_") === !!input.proposedTime,
  "Only leave proposals require proposedTime") satisfies z.ZodType<ResolveGapInput>;

export const completionSchema = z.strictObject({
  ...plan, coverageSlotId: id, actualWorkedMinutes: z.int().nonnegative(),
  status: z.enum(["VERIFIED", "DISPUTED"]),
}) satisfies z.ZodType<VerifyDutyCompletionInput>;

// Compare against trusted state inside the same transaction as the write.
export function matchesCurrentPlan(
  input: PlanVersion | { coveragePlanId: null; expectedVersion?: never },
  current: { id: string; version: number } | null
): boolean {
  if (!current) return input.coveragePlanId === null && input.expectedVersion === undefined;
  return input.coveragePlanId === current.id && input.expectedVersion === current.version;
}
