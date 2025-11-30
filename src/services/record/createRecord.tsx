import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

type Parameter = {
  batchId: string;
  record: Record;
};

export async function createRecord(option: Parameter) {
  console.log(option.batchId);
  const url = baseUrl + "api/private/record/create-record";
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined,
  };

  await axios.post(url, {
    employeeId: option.record.employeeId,
    fullName: option.record.fullName,
    hoursGarnered: option.record.hoursGarnered,
    late: option.record.late,
    overtime: option.record.overtime,
    hourlyRate: option.record.hourlyRate,
    recordBatchId: option.batchId,
    adjustmentId: option.record.adjustmentsId
  }, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken(),
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    console.error(error);
    result.error = error;
  });

  return result;
}
