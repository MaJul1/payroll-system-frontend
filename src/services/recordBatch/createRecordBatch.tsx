import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";
import type { AddRecordBatchOption } from "../record/type";
import { getJwtToken } from "../getJwtToken";

export async function createRecordBatch(option: AddRecordBatchOption){
  const url = baseUrl + 'api/private/record-batch/create-record-batch';
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  console.log(JSON.stringify(option));

  await axios.post(url, option, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    console.error(error);
    result.error = error;
  });

  return result;
}