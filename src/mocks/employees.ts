import type {
  Employee,
  CurrentUser,
  EmployeeSkill,
} from "@/contracts";

import { mockBase } from "./company";

const createSkills = (
  skillIds: string[]
): EmployeeSkill[] =>
  skillIds.map((skillId) => ({
    skillId,
    level: "ADVANCED",
    verified: true,
  }));

export const mockEmployees: Employee[] = [
  {
    ...mockBase,
    id: "emp-001",
    userId: "user-001",
    employeeCode: "EMP-001",
    name: "Tanvir Ahmed",
    email: "tanvir@example.com",
    role: "MANAGER",
    departmentId: "dept-001",
    jobPositionId: "job-001",
    managerId: null,
    skills: createSkills(["skill-005", "skill-001"]),
    status: "ACTIVE",
  },
  ...[
    { id: "002", name: "Abid" },
    { id: "003", name: "Rohan" },
    { id: "004", name: "Mahin" },
    { id: "005", name: "Faisal" },
    { id: "006", name: "Karim" },
  ].map(
    (person): Employee => ({
      ...mockBase,
      id: `emp-${person.id}`,
      userId: `user-${person.id}`,
      employeeCode: `EMP-${person.id}`,
      name: person.name,
      email: `${person.name.toLowerCase()}@example.com`,
      role: "EMPLOYEE",
      departmentId: "dept-001",
      jobPositionId: "job-002",
      managerId: "emp-001",
      skills: createSkills(["skill-001"]),
      status: "ACTIVE",
    })
  ),
  {
    ...mockBase,
    id: "emp-007",
    userId: "user-007",
    employeeCode: "EMP-007",
    name: "Nira",
    email: "nira@example.com",
    role: "EMPLOYEE",
    departmentId: "dept-003",
    jobPositionId: "job-004",
    managerId: "emp-001",
    skills: createSkills(["skill-001", "skill-003"]),
    status: "ACTIVE",
  },
  {
    ...mockBase,
    id: "emp-008",
    userId: "user-008",
    employeeCode: "EMP-008",
    name: "Sumon",
    email: "sumon@example.com",
    role: "EMPLOYEE",
    departmentId: "dept-003",
    jobPositionId: "job-004",
    managerId: "emp-001",
    skills: createSkills(["skill-003"]),
    status: "ACTIVE",
  },
  {
    ...mockBase,
    id: "emp-009",
    userId: "user-009",
    employeeCode: "EMP-009",
    name: "Hasan",
    email: "hasan@example.com",
    role: "EMPLOYEE",
    departmentId: "dept-002",
    jobPositionId: "job-003",
    managerId: "emp-001",
    skills: createSkills(["skill-002"]),
    status: "ACTIVE",
  },
];

export const mockCurrentEmployee: CurrentUser = {
  userId: "user-002",
  employeeId: "emp-002",
  organizationId: mockBase.organizationId,
  name: "Abid",
  role: "EMPLOYEE",
};

export const mockCurrentManager: CurrentUser = {
  userId: "user-001",
  employeeId: "emp-001",
  organizationId: mockBase.organizationId,
  name: "Tanvir Ahmed",
  role: "MANAGER",
};