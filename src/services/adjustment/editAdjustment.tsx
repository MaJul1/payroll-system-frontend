import type { Adjustment } from "../../types/adjustment/adjustment";
import type { ApiResponse } from "../../types/api/apiResponse";

export async function editAdjustment(e: Adjustment) {
  console.log('Editing Adjustment');
  console.log(e);
  
  await new Promise(r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}