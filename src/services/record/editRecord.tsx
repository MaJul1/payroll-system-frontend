import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";

export async function editRecord(e: Record) {
  console.log("Editing Record");
  console.log(e);
  await new Promise (r => setTimeout(r, 1000));

  const result: ApiResponse<undefined> = {
    isSuccessful: true,
    value: undefined
  }

  return result;
}
