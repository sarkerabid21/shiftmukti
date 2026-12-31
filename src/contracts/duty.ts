import type { ID, BaseEntity } from "./common";

export type DutyPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export type DutyStatus =
  | "ACTIVE"
  | "INACTIVE";

export interface Duty extends BaseEntity {
  departmentId: ID;
  name: string;
  description?: string;
  requiredSkillIds: ID[];
  priority: DutyPriority;
  minimumEmployees: number;
  isSplittable: boolean;
  isReschedulable: boolean;
  status: DutyStatus;
}