import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

type ReturnType = {
  maximumPage: number;
  currentPage: number;
  record: Record[];
}

const records: Record[] = [
  {
    id: "rec-001",
    employeeId: "EMP-101",
    employeeFullName: "Juan Dela Cruz",
    hoursGarnered: 160,
    overtime: 12,
    late: 3,
    hourlyRate: 120,
  },
  {
    id: "rec-002",
    employeeId: "EMP-102",
    employeeFullName: "Maria Santos",
    hoursGarnered: 152,
    overtime: 8,
    late: 1,
    hourlyRate: 115,
  },
  {
    id: "rec-003",
    employeeId: "EMP-103",
    employeeFullName: "Pedro Reyes",
    hoursGarnered: 168,
    overtime: 15,
    late: 2,
    hourlyRate: 130,
  },
  {
    id: "rec-004",
    employeeId: "EMP-104",
    employeeFullName: "Ana Cruz",
    hoursGarnered: 140,
    overtime: 5,
    late: 4,
    hourlyRate: 110,
  },
  {
    id: "rec-005",
    employeeId: "EMP-105",
    employeeFullName: "Mark Villanueva",
    hoursGarnered: 175,
    overtime: 20,
    late: 0,
    hourlyRate: 125,
  },
];

export async function fetchRecordsByRecordBatchId(recordBatchId: string) {
  await new Promise(r => setTimeout(r, 450));

  const result: ApiResponse<ReturnType> = {
    isSuccessful: true,
    value: {
      maximumPage: 10,
      currentPage: 1,
      record: records
    }
  }

  return result;
}