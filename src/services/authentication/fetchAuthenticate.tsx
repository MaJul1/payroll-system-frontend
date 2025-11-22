import type { ApiResponse } from "../../types/api/apiResponse";

export async function fetchAuthenticate() {
  await new Promise (r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  return result;
}