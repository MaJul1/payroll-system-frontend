import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";

export async function editRecordBatch(e: RecordBatch) {
  await new Promise(r => setTimeout(r, 2000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  };

  return result;
}