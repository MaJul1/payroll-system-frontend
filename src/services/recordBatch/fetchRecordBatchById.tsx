import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

export async function fetchRecodBatchById(id: string) {
  const url = new URL(
    baseUrl + "api/private/record-batch/get-record-batch-by-id"
  );
  url.searchParams.set("RecordBatchId", id);  

  let result: ApiResponse<RecordBatch> = {
    isSuccessful: false,
    value: {} as RecordBatch,
  };

  await axios
    .get(url.toString(), {
      headers: {
        Authorization: "Bearer " + getJwtToken(),
      },
    })
    .then((response) => {
      console.log(response);
      result.isSuccessful = true;
      result.value = {
        ...response.data,
        status: response.data.status == 1 ? 'added' : 'processing'
      };
    })
    .catch(error => {
      result.error = error;
    });

    return result;
}
