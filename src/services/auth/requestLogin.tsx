import type { ApiResponse } from "../../types/api/apiResponse";

export async function requestLogin(
  username: string,
  password: string
): Promise<ApiResponse<undefined>> {
  // initiate login functionality here.

  await new Promise((r) => setTimeout(r, 1000));

  return {
    isSuccessful: true,
    value: undefined
  };
}
