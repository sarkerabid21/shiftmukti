import type {
  ID,
  BaseEntity,
  UserRole,
  EmploymentStatus,
} from "./common";

export interface Organization extends BaseEntity {
  name: string;
  industry: string;
  timezone: string;
}

export interface Department extends BaseEntity {
  name: string;
  description?: string;
}

export interface Skill extends BaseEntity {
  name: string;
  description?: string;
}

export interface JobPosition extends BaseEntity {
  departmentId: ID;
  title: string;
  requiredSkillIds: ID[];
}

export type SkillLevel =
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "EXPERT";

export interface EmployeeSkill {
  skillId: ID;
  level: SkillLevel;
  verified: boolean;
}

export interface Employee extends BaseEntity {
  userId: ID;
  employeeCode: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId: ID;
  jobPositionId: ID;
  managerId: ID | null;
  skills: EmployeeSkill[];
  status: EmploymentStatus;
  avatarUrl?: string;
}