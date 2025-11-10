export interface LedgerType {
  id: string;
  employeeId: string;
  fullName: string;
  grossPay: number;
  additional: number;
  deduction: number;
  netPay: number;
  startDate: string;
  endDate: string;
  creationDate: string;
  isArchived: boolean;
}
