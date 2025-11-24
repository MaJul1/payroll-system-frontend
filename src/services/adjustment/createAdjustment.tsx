import type { Adjustment } from "../../types/adjustment/adjustment";
import type { ApiResponse } from "../../types/api/apiResponse";

export async function createAdjustment(e: Adjustment) {
  console.log('Creating Adjustment');
  console.log(e);
  
  await new Promise(r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}