import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

type GetRecordBatchOption = {
  year?: number;
  search?: string;
  page?: number;
};

type GetRecordBatchReturn = {
  earliestYear: number;
  oldestYear: number;
  currentPage: number;
  maximumPage: number;
  record: RecordBatch[];
};

export async function fetchAllRecordBatch(option: GetRecordBatchOption = {}) {
  const url = new URL(baseUrl + 'api/private/record-batch/get-all-record-batch');
  url.searchParams.set('PageNumber', option.page?.toString() ?? '1');
  url.searchParams.set('Search', option.search ?? '');
  url.searchParams.set('Year', option.year?.toString() ?? '');

  let result: ApiResponse<GetRecordBatchReturn> = {
    isSuccessful: false,
    value: {} as GetRecordBatchReturn
  }

  await axios.get(url.toString(), {
    headers: {
      Authorization: 'Bearer ' + getJwtToken(),
    }
  }).then(
    response => {
      console.log(result);
      result.isSuccessful = true;
      result.value = {
        ...response.data,
        record: response.data.record.map(mapRecordBatch),
      }
    }
  ).catch( error => {
    result.error = error;
  });

  return result;
}

const mapRecordBatch = (rb: any): RecordBatch => ({
  ...rb,
  status: rb.status === 1 ? 'added' : 'processing'
});
