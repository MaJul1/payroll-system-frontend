import { collection, getDocs } from "firebase/firestore";
import type { Employee } from "../types/employees";
import { db } from "../hrSystemDb";
import type { ApiResponse } from "../../../types/api/apiResponse";

export async function getAllEmployees(searchText?: string): Promise<ApiResponse<Employee[]>> {
  let result: ApiResponse<Employee[]> = {
    isSuccessful: false,
    value: []
  };
  
  try {
    const employeesCollection = collection(db, "employees");
    const snapshot = await getDocs(employeesCollection);

    const employees: Employee[] = snapshot.docs.map(doc => {
      const data = doc.data() as any;

      return {
        id: data.id ?? doc.id,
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
    });

    const q = (searchText ?? "").trim().toLowerCase();

    const filtered = q
      ? employees.filter(e => {
          const fullName = `${e.firstName ?? ""} ${e.lastName ?? ""}`.trim().toLowerCase();
          const idStr = (e.id ?? "").toString().toLowerCase();
          return idStr.includes(q) || fullName.includes(q);
        })
      : employees;

    result.isSuccessful = true;
    result.value = filtered;
    return result;

  } catch (error) {
    console.error("Error fetching employees:", error);
    return result;
  }
}