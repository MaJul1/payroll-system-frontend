import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

export async  function createRecord(record: Record) {
  console.log('Creating new record');
  console.log(record);
  
  await new Promise(r => setTimeout(r, 2000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  };

  return result;
}