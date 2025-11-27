import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function fetchAuthenticate() {
  const url = baseUrl + 'api/auth/status';
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  };
  const token = localStorage.getItem("JwtToken");

  if (token == null || token == undefined)
  {
    return result;
  }

  await axios.get(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  })
  .then(response => {
    if (response.status === 200) {
      result.isSuccessful = true;
    }
  })
  .catch(error => {
    result.error = error;
  });

  return result;
}