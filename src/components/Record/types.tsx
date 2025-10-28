export interface Record {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  createdDate: Date;
  status?: 'pending' | 'added';
  records: IndividualRecord[];
}

export interface IndividualRecord {
    id: string;
    employeeId: string;
    employeeFirstName: string;
    employeeLastName: string;
    baseSalary: number;
    hoursGarnered: number;
    hoursLate: number;
    hoursOvertime: number;
}