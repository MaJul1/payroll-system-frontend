import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { RecordBatch } from "../../types/record/recordBatch";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

const data: RecordBatch = {
  id: "a9d3f1b2",
  name: "Batch A",
  recordCount: 20,
  status: "processing",
  startDate: new Date("2025-03-12"),
  endDate: new Date("2025-03-18"),
  dateCreated: new Date("2025-03-10"),
};

export async function fetchRecodBatchById(id: string) {
  // "dto": {
  // "id": 0,
  // "name": "string",
  // "startDate": "2025-11-30",
  // "endDate": "2025-11-30",
  // "dateCreated": "2025-11-30"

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
      result.isSuccessful = true;
      result.value = {
        ...result.value,
        id: response.data.dto.id,
        name: response.data.dto.name,
        startDate: response.data.dto.startDate,
        endDate: response.data.dto.endDate,
        dateCreated: response.data.dto.dateCreated, // double-check if this is really correct
        status: response.data.dto.status === 1 ? 'added' : 'processing',
        recordCount: response.data.recordCount
      };
    })
    .catch();
}
