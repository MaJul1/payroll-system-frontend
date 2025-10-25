import type { AdjustmentType } from "../../types";

interface AdjustmentViewData {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  type: AdjustmentType;
}

const AdjustmentView = () => {
  return (
    <>
      <h3>AdjustmentView</h3>
      <hr />
    </>
  )
}

export default AdjustmentView