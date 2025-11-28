import axios from "axios";
import type { Adjustment } from "../../types/adjustment/adjustment";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function fetchAllAdjustments() {
  const url = baseUrl + 'api/private/adjustment/get-all-adjustments';
  const token = localStorage.getItem('JwtToken');
  
  let result: ApiResponse<Adjustment[]> = {
    isSuccessful: false,
    value: []
  }

  await axios.get(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then(response => {
    console.log(response);
    result.isSuccessful = true;
    result.value = response.data.adjustments.map((adj: {type: number}) => ({
      ...adj,
      type: adj.type === 1 ? "deduction": "additional"
    }));
  })
  .catch(error => {
    result.error = error;
  });

  return result; 
}