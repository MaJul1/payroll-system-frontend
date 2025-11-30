import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

export async function importRecordBatchToLedger(recordBatchId: string ) {
  const url = baseUrl + 'api/private/record-batch/process-record-batch-to-ledger';
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined
  };

  await axios.post(url, {recordBatchId: recordBatchId}, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error;
  });

  return result;
}