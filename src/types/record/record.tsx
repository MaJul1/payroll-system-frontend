export interface Record {
  id: string;
  employeeId: string;
  fullName: string;
  hoursGarnered: number;
  overtime: number;
  late: number;
  hourlyRate: number;
  holiday: number;
  adjustmentsId: string[];
};