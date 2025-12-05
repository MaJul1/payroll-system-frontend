import { doc, getDoc } from "firebase/firestore";
import type { ApiResponse } from "../../../types/api/apiResponse";
import type { Employee } from "../types/employees";
import { db } from "../hrSystemDb";

export async function getEmployeeById(id: string): Promise<ApiResponse<Employee | null>> {
  let result: ApiResponse<Employee | null> = {
    isSuccessful: false,
    value: null
  };

  try {
    const employeeRef = doc(db, "employees", id);
    const snapshot = await getDoc(employeeRef);

    if (!snapshot.exists()) {
      return result;
    }

    const data = snapshot.data() as any;

    const employee: Employee = {
      id: data.id ?? snapshot.id,
      tinNumber: data.tinNumber,
      gender: data.gender,
      contactNumber: data.contactNumber,
      createdAt: data.createdAt,
      email: data.email,
      employeeType: data.employeeType,
      firstName: data.firstName,
      hireDate: data.hireDate,
      hourlyRate: data.hourlyRate,
      lastName: data.lastName,
      monthlySalary: data.monthlySalary,
      pagIbigNumber: data.pagIbigNumber,
      philHealthNumber: data.philHealthNumber,
      phoneNumber: data.phoneNumber,
      position: data.position,
      sssNumber: data.sssNumber,
      status: data.status,
      supervisorId: data.supervisorId ?? null,
      supervisorName: data.supervisorName ?? null,
    };

    result.isSuccessful = true;
    result.value = employee;
    return result;

  } catch (error) {
    console.error("Error fetching employee:", error);
    return result;
  }
}