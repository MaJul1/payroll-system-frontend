import axios from "axios";
import type { Adjustment } from "../../types/adjustment/adjustment";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function createAdjustment(e: Adjustment) {
  const url = baseUrl + 'api/private/adjustment/create-adjustment';
  const token = localStorage.getItem('JwtToken');
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  }

  await axios.post(url, {
    name: e.name,
    type: e.type == 'deduction'? 1 : 0,
    amount: e.amount,
    percentageByBasePay: e.percentageByBasePay
  }, {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error;
  });

  return result;
}