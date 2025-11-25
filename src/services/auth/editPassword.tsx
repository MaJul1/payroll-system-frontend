import type { ApiResponse } from "../../types/api/apiResponse";

export async function editPassword(newPassword: string) {
  console.log('Changing password to: ' + newPassword);
  await new Promise(r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
} 