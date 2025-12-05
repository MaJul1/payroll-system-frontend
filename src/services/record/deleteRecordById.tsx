import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

export async function deleteRecordById(e: string) {
  const url = new URL(baseUrl + 'api/private/record/delete-record');

  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  await axios.post(url.toString(), {
    recordId: e
  }, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error;
  });

  return result;
}