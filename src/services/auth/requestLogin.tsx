import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function requestLogin(username: string, password: string) {
  const url = baseUrl + "api/auth/login";
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined,
  };

  await axios.post(url, { username, password }).then((response) => {
    if (response.status === 200) {
      localStorage.setItem("JwtToken", response.data.token);
      result.isSuccessful = true;
      return result;
    }
  }).catch(error => {
    console.error(error);
  });

  return result;
}
