import axios from "axios";
import type { ApiResponse } from "../../types/api/apiResponse";
import { baseUrl } from "../baseUrl";
import type { Attendance } from "../integration/types/attendance";
import type { Employee } from "../integration/types/employees";
import { getJwtToken } from "../getJwtToken";

export async function addRecord(e: Employee, a: Attendance[]) {
  //   {
  //   "employeeId": "string",
  //   "fullName": "string",
  //   "hourlyRate": 0,
  //   "attendance": [
  //     {
  //       "hoursGarnered": 0,
  //       "late": 0,
  //       "overtime": 0,
  //       "holiday": 0
  //     }
  //   ]
  // }

  const url = baseUrl + "api/private/record/add-record";
  let result: ApiResponse<undefined> = {
    isSuccessful: false,
    value: undefined,
  };

  const obj = {
    employeeId: e.id,
    fullName: e.firstName + " " + e.lastName,
    hourlyRate: Math.round(e.hourlyRate),
    attendance: a.map((a) => ({
      hoursGarnered: Math.round(a.hoursWorked),
      late: Math.round(a.lateMinutes / 60),
      overtime: Math.round(a.overtimeHours),
      holiday: 0,
    })),
  };

  await axios.post(url, obj, {
    headers: {
      Authorization: "Bearer " + getJwtToken(),
    },
  }).then(() => {
    result.isSuccessful = true;
  }).catch(error => {
    result.error = error;
  });

  return result;
}
