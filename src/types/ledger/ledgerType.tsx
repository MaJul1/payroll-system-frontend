import type { ImmutableAdjustments } from "../adjustment/immutableAdjustments";

export interface Ledger {
  id: string;
  employeeId: string;
  fullName: string;
  grossPay: number;
  totalAdditions: number;
  totalDeductions: number;
  netPay: number;
  basePay: number;
  startDate: string;
  endDate: string;
  creationDate: string;
  isArchived: boolean;
  adjustments: ImmutableAdjustments[];
}
