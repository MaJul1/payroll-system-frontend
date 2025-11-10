import type { ResultType } from "../types/api/ResultType";
import type { LedgerType } from "../types/ledger/LedgerType";

interface GetLedgerOptions {
  page?: number;
  search?: string;
  filterStartCreationDate?: Date;
  filterEndCreationDate?: Date;
  archived?: boolean;
}

export async function GetLedger(options: GetLedgerOptions = {}) {
  const record: LedgerType[] = [
    {
      id: "1a2b3c4d",
      employeeId: "EMP-001",
      fullName: "Juan Dela Cruz",
      grossPay: 32000,
      additional: 2500,
      deduction: 1200,
      netPay: 33300,
      startDate: "October 1, 2025",
      endDate: "October 15, 2025",
      creationDate: "October 16, 2025",
      isArchived: options.archived ?? false,
    },
    {
      id: "2b3c4d5e",
      employeeId: "EMP-002",
      fullName: "Maria Santos",
      grossPay: 28500,
      additional: 1800,
      deduction: 900,
      netPay: 29400,
      startDate: "October 1, 2025",
      endDate: "October 15, 2025",
      creationDate: "October 16, 2025",
      isArchived: options.archived ?? false,
    },
    {
      id: "3c4d5e6f",
      employeeId: "EMP-003",
      fullName: "Pedro Reyes",
      grossPay: 41000,
      additional: 3500,
      deduction: 2100,
      netPay: 42400,
      startDate: "October 16, 2025",
      endDate: "October 31, 2025",
      creationDate: "November 1, 2025",
      isArchived: options.archived ?? false,
    },
    {
      id: "4d5e6f7g",
      employeeId: "EMP-004",
      fullName: "Ana Gomez",
      grossPay: 29500.8,
      additional: 1200.23,
      deduction: 700.1,
      netPay: 30000.311,
      startDate: "October 16, 2025",
      endDate: "October 31, 2025",
      creationDate: "November 1, 2025",
      isArchived: options.archived ?? false,
    },
    {
      id: "5e6f7g8h",
      employeeId: "EMP-005",
      fullName: "Jose Ramos",
      grossPay: 36000,
      additional: 2000,
      deduction: 1600,
      netPay: 36400,
      startDate: "November 1, 2025",
      endDate: "November 15, 2025",
      creationDate: "November 16, 2025",
      isArchived: options.archived ?? false,
    },
  ];

  const result: ResultType = {
    isSuccessful: true,
    value: {
      page: options.page,
      maximumPage: 10,
      record,
    },
  };

  await new Promise((r) => setTimeout(r, 400));

  return result;
}

export async function ArchiveLedger(id: string) {
  console.log("Archiving " + id);

  await new Promise((r) => setTimeout(r, 1000));

  const result: ResultType = {
    isSuccessful: true,
  };

  return result;
}

export async function UnarchiveLedger(id: string) {
  console.log("Unarchiving " + id);

  await new Promise((r) => setTimeout(r, 1000));

  const result: ResultType = {
    isSuccessful: true,
  };

  return result;
}
