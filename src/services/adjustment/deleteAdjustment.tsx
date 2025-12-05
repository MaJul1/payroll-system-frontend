import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function deleteAdjustment (adjustmentId: string) {
  const url = new URL (baseUrl + 'api/private/adjustment/delete-adjustment');
  url.searchParams.set('Id', adjustmentId)
  const token = localStorage.getItem('JwtToken');

  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  await axios.post(url.toString(), {}, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error;
  });

  return result;

}