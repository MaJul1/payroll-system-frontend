import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";

export async function requestArchiveLedgerById(id: string) {
  console.log('archiving' + id);
  const url = baseUrl + 'api/private/ledger/archive-ledger'
  const token = localStorage.getItem('JwtToken');
  const result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  };

  await axios.post(url, {
    ledgerId: id
  }, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error; 
  });

  return result;
}
