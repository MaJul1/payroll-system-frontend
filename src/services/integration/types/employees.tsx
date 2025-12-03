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