import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../hrSystemDb";
import type { Attendance } from "../types/attendance";
import type { ApiResponse } from "../../../types/api/apiResponse";
import { firestoreTimestampToDate } from "../../../utility/firestampFormatConverter";

export async function getAttendanceByEmployeeId(
  employeeId: string,
  startDate?: Date,
  endDate?: Date
): Promise<ApiResponse<Attendance[]>> {
  let result: ApiResponse<Attendance[]> = {
    isSuccessful: false,
    value: []
  }
  
  try {
    const attendanceCollection = collection(db, "attendance");

    const q = query(attendanceCollection, where("employeeId", "==", employeeId));

    const snapshot = await getDocs(q);

    const records: Attendance[] = snapshot.docs.map(doc => {
      const data = doc.data();
      console.log(data);

      return {
        id: data.id,
        employeeId: data.employeeId,
        date: data.date,
        createdAt: data.createdAt,
        dayType: data.dayType,
        hoursWorked: data.hoursWorked,
        lateMinutes: data.lateMinutes,
        overtimeHours: data.overtimeHours,
        remarks: data.remarks,
        status: data.status,
        timeIn: data.timeIn,
        timeOut: data.timeOut
      };
    });

    if (startDate || endDate) {
      const startTs = startDate ? startDate.getTime() : undefined;
      const endTs = endDate ? endDate.getTime() : undefined;
      result.value = records.filter(r => {
        const d = r.date instanceof Date ? r.date.getTime() : new Date(firestoreTimestampToDate(r.date)).getTime();
        const afterStart = startTs === undefined || d >= startTs;
        const beforeEnd = endTs === undefined || d <= endTs;
        return afterStart && beforeEnd;
      });
    }

    result.isSuccessful = true;
    if (!(startDate || endDate)) {
      result.value = records;
    }
  } catch (error) {
    console.error("Error fetching attendance by employeeId:", error);
  }
  return result;
}
