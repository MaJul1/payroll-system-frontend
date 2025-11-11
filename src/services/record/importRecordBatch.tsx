import type { ResultType } from "../../types/api/ResultType";
import type { AddRecordBatchOption } from "./type";

export async function ImportRecordBatch(option: AddRecordBatchOption){
  console.log('Importing record batch.');
  console.log(option);

  await new Promise(r => setTimeout(r, 1500));

  const result: ResultType = {
    isSuccessful: true
  }

  return result;
}