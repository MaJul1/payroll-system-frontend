export interface Ledger {
  id: string;
  employeeId: string;
  fullName: string;
  grossPay: number;
  additions: number;
  deductions: number;
  netPay: number;
  startDate: string;
  endDate: string;
  creationDate: string;
  isArchived: boolean;
}
