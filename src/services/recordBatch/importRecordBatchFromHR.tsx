import type { ApiResponse } from "../../types/api/apiResponse";
import type { AddRecordBatchOption } from "../record/type";

export async function importRecordBatchFromHR(option: AddRecordBatchOption){
  console.log('Importing record batch.');
  console.log(option);

  await new Promise(r => setTimeout(r, 1500));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}