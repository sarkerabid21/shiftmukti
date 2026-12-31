import type {
  BenefitWallet,
  BenefitTransaction,
  DutyCompletion,
} from "@/contracts";

import { mockEmployees } from "./employees";

export const mockDutyCompletions: DutyCompletion[] = [];

export const mockBenefitTransactions: BenefitTransaction[] = [];

export const mockBenefitWallets: BenefitWallet[] =
  mockEmployees
    .filter((employee) => employee.role === "EMPLOYEE")
    .map((employee) => ({
      employeeId: employee.id,
      availableTimeCreditMinutes: 0,
      swapPriorityPoints: 0,
      pendingOvertimeAmount: 0,
      totalPaidOvertimeAmount: 0,
      currency: "BDT",
      transactions: [],
    }));

const employeeWallet = mockBenefitWallets.find(
  wallet => wallet.employeeId === "emp-002"
);
if (!employeeWallet) throw new Error("Missing demo employee wallet");
export const mockBenefitWallet: BenefitWallet = employeeWallet;
