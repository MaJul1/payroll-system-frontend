import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";

type GetRecordBatchOption = {
  year?: number;
  search?: string;
  page?: number;
};

type GetRecordBatchReturn = {
  earliestYear: number;
  oldestYear: number;
  currentPage: number;
  maximumPage: number;
  record: RecordBatch[];
};

const recordBatchData: RecordBatch[] = [
  {
    id: "a9d3f1b2",
    name: "Batch A",
    recordCount: 20,
    status: "processing",
    startDate: "2025-03-12",
    endDate: "2025-03-18",
    dateCreated: "2025-03-10",
  },
  {
    id: "c8e7a5d1",
    name: "Batch B",
    recordCount: 20,
    status: "added",
    startDate: "2025-05-01",
    endDate: "2025-05-07",
    dateCreated: "2025-04-28",
  },
  {
    id: "f3b6c2e9",
    name: "Batch C",
    recordCount: 20,
    status: "processing",
    startDate: "2025-07-20",
    endDate: "2025-07-24",
    dateCreated: "2025-07-18",
  },
  {
    id: "d1a4f9e5",
    name: "Batch D",
    recordCount: 20,

    status: "added",
    startDate: "2025-09-02",
    endDate: "2025-09-06",
    dateCreated: "2025-08-30",
  },
  {
    id: "e7b1c4a8",
    name: "Batch E",
    recordCount: 20,
    status: "processing",
    startDate: "2025-11-10",
    endDate: "2025-11-15",
    dateCreated: "2025-11-08",
  },
  {
    id: "e7b2c4n8",
    name: "Batch E",
    recordCount: 20,
    status: "processing",
    startDate: "2025-11-10",
    endDate: "2025-11-15",
    dateCreated: "2025-11-08",
  },
  {
    id: "e7b2c4a7",
    name: "Batch E",
    recordCount: 20,
    status: "processing",
    startDate: "2025-11-10",
    endDate: "2025-11-15",
    dateCreated: "2025-11-08",
  },
  {
    id: "e7b2c4a9",
    name: "Batch E",
    recordCount: 20,
    status: "processing",
    startDate: "2025-11-10",
    endDate: "2025-11-15",
    dateCreated: "2025-11-08",
  },
];

export async function fetchAllRecordBatch(option: GetRecordBatchOption = {}) {
  if (
    option.year != undefined &&
    option.year < 1800 &&
    option.year > new Date().getFullYear()
  ) {
    throw console.error("Invalid parameter.");
  }

  await new Promise((r) => setTimeout(r, 500));

  const result: ApiResponse<GetRecordBatchReturn> = {
    isSuccessful: true,
    value: {
      earliestYear: 2025,
      oldestYear: 2024,
      currentPage: 1,
      maximumPage: 10,
      record: recordBatchData,
    },
  };

  return result;
}
