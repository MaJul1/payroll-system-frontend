import type { Result } from "../types/api/Result";

export async function ExecuteLogin(username: string, password: string) : Promise<Result> {
  // initiate login functionality here.
  console.log(username, password);

  await new Promise(r => setTimeout(r, 1000));

  return {
    isSuccessful: true
  }
}