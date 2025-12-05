import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import type { Record } from "../../types/record/record";
import { baseUrl } from "../baseUrl";
import { getJwtToken } from "../getJwtToken";

export async function editRecord(e: Record) {
  const url = baseUrl + "api/private/record/update-record";
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined,
  };

  await axios.post(url, {
    id: e.id,
    employeeId: e.employeeId,
    fullName: e.fullName,
    hoursGarnered: e.hoursGarnered,
    late: e.late,
    overtime: e.overtime,
    hourlyRate: e.hourlyRate,
    adjustmentId: e.adjustmentsId,
  }, {
    headers: {
      Authorization: 'Bearer ' + getJwtToken()
    }
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error
  });

  return result;
}
