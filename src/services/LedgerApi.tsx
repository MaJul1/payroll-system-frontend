import type { ResultType } from "../types/api/ResultType";
import type { LedgerType } from "../types/ledger/LedgerType";

export async function GetLedger(page?: number, search?: string, filterStartCreationDate?: Date,  filterEndCreationDate?: Date) {
  const record: LedgerType[] = [
    {
      id: "1a2b3c4d",
      employeeId: "EMP-001",
      fullName: "Juan Dela Cruz",
      grossPay: 32000,
      additional: 2500,
      deduction: 1200,
      netPay: 33300,
      startDate: new Date("2025-10-01"),
      endDate: new Date("2025-10-15"),
      creationDate: new Date("2025-10-16"),
    },
    {
      id: "2b3c4d5e",
      employeeId: "EMP-002",
      fullName: "Maria Santos",
      grossPay: 28500,
      additional: 1800,
      deduction: 900,
      netPay: 29400,
      startDate: new Date("2025-10-01"),
      endDate: new Date("2025-10-15"),
      creationDate: new Date("2025-10-16"),
    },
    {
      id: "3c4d5e6f",
      employeeId: "EMP-003",
      fullName: "Pedro Reyes",
      grossPay: 41000,
      additional: 3500,
      deduction: 2100,
      netPay: 42400,
      startDate: new Date("2025-10-16"),
      endDate: new Date("2025-10-31"),
      creationDate: new Date("2025-11-01"),
    },
    {
      id: "4d5e6f7g",
      employeeId: "EMP-004",
      fullName: "Ana Gomez",
      grossPay: 29500,
      additional: 1200,
      deduction: 700,
      netPay: 30000,
      startDate: new Date("2025-10-16"),
      endDate: new Date("2025-10-31"),
      creationDate: new Date("2025-11-01"),
    },
    {
      id: "5e6f7g8h",
      employeeId: "EMP-005",
      fullName: "Jose Ramos",
      grossPay: 36000,
      additional: 2000,
      deduction: 1600,
      netPay: 36400,
      startDate: new Date("2025-11-01"),
      endDate: new Date("2025-11-15"),
      creationDate: new Date("2025-11-16"),
    },
  ];

  const result: ResultType = {
    isSuccessful: true,
    value: {
      page: {page},
      maximumPage: 10,
      record
    }
  };

  await new Promise(r => setTimeout(r, 400));

  return result;
}