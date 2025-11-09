import type { ResultType } from "../types/api/ResultType";

export async function ExecuteLogin(username: string, password: string) : Promise<ResultType> {
  // initiate login functionality here.
  console.log(username, password);

  await new Promise(r => setTimeout(r, 1000));

  return {
    isSuccessful: true
  }
}