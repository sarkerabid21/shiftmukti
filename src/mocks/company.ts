import type {
  Organization,
  Department,
  Skill,
  JobPosition,
  CompanyPolicy,
} from "@/contracts";

export const MOCK_ORG_ID = "org-001";

export const MOCK_TIMESTAMP =
  "2026-12-31T09:00:00+06:00";

export const mockBase = {
  organizationId: MOCK_ORG_ID,
  createdAt: MOCK_TIMESTAMP,
  updatedAt: MOCK_TIMESTAMP,
};

export const mockOrganization: Organization = {
  ...mockBase,
  id: MOCK_ORG_ID,
  name: "NovaTech Customer Services Ltd.",
  industry: "BPO / Customer Support",
  timezone: "Asia/Dhaka",
};

export const mockDepartments: Department[] = [
  {
    ...mockBase,
    id: "dept-001",
    name: "Customer Support",
  },
  {
    ...mockBase,
    id: "dept-002",
    name: "Technical Support",
  },
  {
    ...mockBase,
    id: "dept-003",
    name: "Back Office",
  },
  {
    ...mockBase,
    id: "dept-004",
    name: "Quality Assurance",
  },
];

export const mockSkills: Skill[] = [
  {
    ...mockBase,
    id: "skill-001",
    name: "Customer Support",
  },
  {
    ...mockBase,
    id: "skill-002",
    name: "Technical Support",
  },
  {
    ...mockBase,
    id: "skill-003",
    name: "Data Entry",
  },
  {
    ...mockBase,
    id: "skill-004",
    name: "Quality Assurance",
  },
  {
    ...mockBase,
    id: "skill-005",
    name: "Team Management",
  },
];

export const mockJobPositions: JobPosition[] = [
  {
    ...mockBase,
    id: "job-001",
    departmentId: "dept-001",
    title: "Operations Manager",
    requiredSkillIds: ["skill-005"],
  },
  {
    ...mockBase,
    id: "job-002",
    departmentId: "dept-001",
    title: "Customer Support Executive",
    requiredSkillIds: ["skill-001"],
  },
  {
    ...mockBase,
    id: "job-003",
    departmentId: "dept-002",
    title: "Technical Support Executive",
    requiredSkillIds: ["skill-002"],
  },
  {
    ...mockBase,
    id: "job-004",
    departmentId: "dept-003",
    title: "Back Office Executive",
    requiredSkillIds: ["skill-003"],
  },
  {
    ...mockBase,
    id: "job-005",
    departmentId: "dept-004",
    title: "Quality Analyst",
    requiredSkillIds: ["skill-004"],
  },
];

export const mockCompanyPolicy: CompanyPolicy = {
  ...mockBase,
  id: "policy-001",
  maxDailyWorkMinutes: 480,
  maxWeeklyWorkMinutes: 2400,
  minimumRestMinutes: 660,
  minimumLeaveMinutes: 30,
  coverageSlotMinutes: 30,
  maxRematchAttempts: 3,
  allowVoluntaryOvertime: true,
  allowCrossDepartmentCoverage: true,
  allowCounterOffers: true,
  allowTimeCredit: true,
  allowSwapPriority: true,
};