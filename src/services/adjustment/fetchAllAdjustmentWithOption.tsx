import type { Adjustment } from "../../types/adjustment/adjustment"
import type { ApiResponse } from "../../types/api/apiResponse";

const adjustments: Adjustment[] = [
  {
    id: "b3f72d9a",
    name: "SSS Contribution",
    amount: 600,
    percentageByBasePay: 4.0,
    type: "deduction",
  },
  {
    id: "c91e47fb",
    name: "PhilHealth",
    amount: 450,
    percentageByBasePay: 3.0,
    type: "deduction",
  },
  {
    id: "e72c14ad",
    name: "Pag-IBIG Contribution",
    amount: 200,
    percentageByBasePay: 1.5,
    type: "deduction",
  },
  {
    id: "f83a95c1",
    name: "Rice Subsidy",
    amount: 1000,
    percentageByBasePay: 0,
    type: "additional",
  },
  {
    id: "8a4d21ef",
    name: "Clothing Allowance",
    amount: 1500,
    percentageByBasePay: 0,
    type: "additional",
  },
  {
    id: "9cb7f13d",
    name: "Meal Allowance",
    amount: 800,
    percentageByBasePay: 0,
    type: "additional",
  },
  {
    id: "a16c92be",
    name: "Performance Bonus",
    amount: 2200,
    percentageByBasePay: 2.5,
    type: "additional",
  },
  {
    id: "7de58ab3",
    name: "Undertime Deduction",
    amount: 300,
    percentageByBasePay: 1.2,
    type: "deduction",
  },
  {
    id: "dc84f27b",
    name: "Tardiness Penalty",
    amount: 150,
    percentageByBasePay: 1.0,
    type: "deduction",
  },
  {
    id: "ed59b48c",
    name: "Training Allowance",
    amount: 900,
    percentageByBasePay: 0,
    type: "additional",
  },
];

type FetchAllAdjustmentsOption = {
  search?: string
  page?: number
}

type FetchAllAdjustmentsReturn = {
  page: number
  maximumPage: number
  result: Adjustment[]
}

export async function fetchAllAdjustmentsWithOptions(option: FetchAllAdjustmentsOption) {
  await new Promise(r => setTimeout(r, 250));

  const result: ApiResponse<FetchAllAdjustmentsReturn> = {
    isSuccessful: true,
    value: {
      page: 1,
      maximumPage: 10,
      result: adjustments
    }
  }

  return result;

}