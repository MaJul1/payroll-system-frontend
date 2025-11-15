type AdjustmentType = 'deduction' | 'additional';

export interface Adjustment {
  id: string;
  name: string;
  amount: number;
  percentageByBasePay: number;
  type: AdjustmentType;
}