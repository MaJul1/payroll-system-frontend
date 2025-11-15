import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

export async  function createRecord(record: Record) {
  await new Promise(r => setTimeout(r, 2000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  };

  return result;
}