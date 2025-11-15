import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

type ReturnType = {
  maximumPage: number;
  currentPage: number;
  record: Record[];
}

const records: Record[] = [
  {
    id: "rec1a8f2",
    employeeId: "EMP-101",
    employeeFullName: "Juan Dela Cruz",
    hoursGarnered: 160,
    overtime: 12,
    late: 3,
    hourlyRate: 120,
    additionalsId: ["a7f9d3b1", "f81bc42e"],   // example links
    deductionsId: ["c29e84fa"],
  },
  {
    id: "rec2c4e9",
    employeeId: "EMP-102",
    employeeFullName: "Maria Santos",
    hoursGarnered: 152,
    overtime: 8,
    late: 1,
    hourlyRate: 115,
    additionalsId: ["e4c72a9f"],
    deductionsId: ["9da3b71c"],
  },
  {
    id: "rec3d7b4",
    employeeId: "EMP-103",
    employeeFullName: "Pedro Reyes",
    hoursGarnered: 168,
    overtime: 15,
    late: 2,
    hourlyRate: 130,
    additionalsId: ["f81bc42e", "e4c72a9f"],
    deductionsId: [],
  },
  {
    id: "rec4a9d1",
    employeeId: "EMP-104",
    employeeFullName: "Ana Cruz",
    hoursGarnered: 140,
    overtime: 5,
    late: 4,
    hourlyRate: 110,
    additionalsId: [],
    deductionsId: ["c29e84fa"],
  },
  {
    id: "rec5b3f7",
    employeeId: "EMP-105",
    employeeFullName: "Mark Villanueva",
    hoursGarnered: 175,
    overtime: 20,
    late: 0,
    hourlyRate: 125,
    additionalsId: ["a7f9d3b1"],
    deductionsId: [],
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