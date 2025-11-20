import type { ApiResponse } from "../../types/api/apiResponse";

export async function importRecordBatchToLedger(recordBatchId: string ) {
  await new Promise (r => setTimeout(r, 4000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}