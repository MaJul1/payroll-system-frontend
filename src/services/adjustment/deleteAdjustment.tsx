import type { ApiResponse } from "../../types/api/apiResponse";

export async function deleteAdjustment (adjustmentId: string) {
  await new Promise(r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}