import type { ResultType } from "../../types/api/ResultType";

export async function requestUnarchiveLedgerById(id: string) {
  console.log("Unarchiving " + id);

  await new Promise((r) => setTimeout(r, 1000));

  const result: ResultType = {
    isSuccessful: true,
  };

  return result;
}