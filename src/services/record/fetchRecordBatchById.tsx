import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";

const data: RecordBatch = {
  id: "a9d3f1b2",
  name: "Batch A",
  recordCount: 20,
  status: "processing",
  startDate: new Date("2025-03-12"),
  endDate: new Date("2025-03-18"),
  dateCreated: new Date("2025-03-10"),
};

export async function fetchRecordBatchById(id: string) {
  await new Promise(r => setTimeout(r, 400));

  const result: ApiResponse<RecordBatch> = {
    isSuccessful: true,
    value: data
  }

  return result;
}
