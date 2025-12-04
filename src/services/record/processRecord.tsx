import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { getJwtToken } from "../getJwtToken";
import { baseUrl } from "../baseUrl";

export async function processAllRecords() {
  const url = baseUrl + 'api/private/record/process-records';
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  await axios.post(url, {}, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(() => {
    result.isSuccessful = true
  }).catch(error => {
    result.error = error;
  });

  return result;
}