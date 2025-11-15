export interface Record {
  id: string;
  employeeId: string;
  employeeFullName: string;
  hoursGarnered: number;
  overtime: number;
  late: number;
  hourlyRate: number;
  additionalsId: string[];
  deductionsId: string[];
};