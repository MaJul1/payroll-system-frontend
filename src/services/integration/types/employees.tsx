import type { FirestoreTimestamp } from "./firestoreTimestamp";

export interface Employee {
  id: string;
  tinNumber: string;
  gender: string;
  contactNumber: string;
  createdAt: FirestoreTimestamp;
  email: string;
  employeeType: string;
  firstName: string;
  hireDate: FirestoreTimestamp;
  hourlyRate: number;
  lastName: string;
  monthlySalary: number;
  pagIbigNumber: string;
  philHealthNumber: string;
  phoneNumber: string;
  position: string;
  sssNumber: string;
  status: string;
  supervisorId: string | null;
  supervisorName: string | null;
}

export const defaultEmployee: Employee = {
  id: "",
  tinNumber: "",
  gender: "",
  contactNumber: "",
  createdAt: {
    seconds: Date.now() / 1000,
    nanoseconds: 0
  },
  email: "",
  employeeType: "",
  firstName: "",
  hireDate: {
    seconds: Date.now() / 1000,
    nanoseconds: 0
  },
  hourlyRate: 0,
  lastName: "",
  monthlySalary: 0,
  pagIbigNumber: "",
  philHealthNumber: "",
  phoneNumber: "",
  position: "",
  sssNumber: "",
  status: "",
  supervisorId: null,
  supervisorName: null
};