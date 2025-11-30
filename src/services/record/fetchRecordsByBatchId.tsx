import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

type ReturnType = {
  maximumPage: number;
  currentPage: number;
  record: Record[];
}

type Parameter = {
  page: number;
  search: string;
  batchId: string;
}

export async function fetchRecordsByRecordBatchId(options: Parameter) {
  const url = new URL(baseUrl + 'api/private/record/get-records-by-batch-id');
  url.searchParams.set('BatchId', options.batchId);
  url.searchParams.set('PageNumber', options.page.toString());
  url.searchParams.set('Search', options.search);

  let result: ApiResponse<ReturnType> = {
    isSuccessful: false,
    value: {} as ReturnType
  };

  await axios.get(url.toString(), {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(response => {
    console.log(response);
    result.isSuccessful = true;
    result.value = {
      maximumPage: response.data.totalPages,
      currentPage: response.data.currentPage,
      record: response.data.records
    }
  }).catch(error => {
    result.error = error;
  });

  return result;
}