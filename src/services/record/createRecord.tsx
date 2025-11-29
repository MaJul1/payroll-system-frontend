import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

type Parameter = {
  batchId: string;
  record: Record;
}

export async  function createRecord(option: Parameter) {
  console.log('Creating new record');
  console.log(option);
  
  await new Promise(r => setTimeout(r, 2000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  };

  return result;
}