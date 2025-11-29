import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

type ReturnType = {
  maximumPage: number;
  currentPage: number;
  record: Record[];
}

type Parameter = {
  page: number;
  search: string;
  batchId: string;
}

export const records: Record[] = [
  {
    id: "rec-001",
    employeeId: "emp-101",
    employeeFullName: "Juan Dela Cruz",
    hoursGarnered: 160,
    overtime: 12,
    late: 3,
    hourlyRate: 120,
    adjustmentsId: ["b3f72d9a", "f83a95c1", "a16c92be"]
  },
  {
    id: "rec-002",
    employeeId: "emp-102",
    employeeFullName: "Maria Santos",
    hoursGarnered: 155,
    overtime: 8,
    late: 1,
    hourlyRate: 140,
    adjustmentsId: ["c91e47fb", "dc84f27b"]
  },
  {
    id: "rec-003",
    employeeId: "emp-103",
    employeeFullName: "Jose Ramirez",
    hoursGarnered: 170,
    overtime: 15,
    late: 0,
    hourlyRate: 130,
    adjustmentsId: ["e72c14ad", "8a4d21ef", "9cb7f13d"]
  },
  {
    id: "rec-004",
    employeeId: "emp-104",
    employeeFullName: "Ana Mariano",
    hoursGarnered: 150,
    overtime: 5,
    late: 4,
    hourlyRate: 110,
    adjustmentsId: ["7de58ab3", "c91e47fb"]
  },
  {
    id: "rec-005",
    employeeId: "emp-105",
    employeeFullName: "Mark Villanueva",
    hoursGarnered: 165,
    overtime: 10,
    late: 2,
    hourlyRate: 135,
    adjustmentsId: ["f83a95c1", "ed59b48c", "b3f72d9a"]
  }
];


export async function fetchRecordsByRecordBatchId(options: Parameter) {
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