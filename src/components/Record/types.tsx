import type { AdjustmentType } from "../../types";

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
    hourlyRate: number;
    hoursGarnered: number;
    hoursOvertime: number;
    bonus: Adjustment[];
    deductions: Adjustment[];
}

export interface Adjustment {
  id: string;
  name: string;
  amount: number;
  basePayPercentage: number;
  type: AdjustmentType
}