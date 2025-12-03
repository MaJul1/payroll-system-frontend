import { collection, getDocs } from "firebase/firestore";
import type { Employee } from "../types/employees";
import { db } from "../hrSystemDb";
import type { ApiResponse } from "../../../types/api/apiResponse";
export async function getAllEmployees() {
  let result: ApiResponse<Employee[]> = {
    isSuccessful: false,
    value: []
  }
  
  try {
    const employeesCollection = collection(db, "employees"); // collection name
    const snapshot = await getDocs(employeesCollection);

    const employees: Employee[] = snapshot.docs.map(doc => {
      const data = doc.data();

      // Map Firestore data to Employee type
      return {
        id: data.id,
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

    result.isSuccessful = true;
    result.value = employees;
    return result;

  } catch (error) {
    console.error("Error fetching employees:", error);
    return result;
  }
}