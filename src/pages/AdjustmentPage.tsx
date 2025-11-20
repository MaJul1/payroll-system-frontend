import AdjustmentTable from "../features/adjustment/AdjustmentTable";
import { useSidebar } from "../hook/useSidebar";

const AdjustmentPage = () => {
  useSidebar("adjustment");

  return (
    <>
      <h3>Adjustments</h3>
      <hr />
      <AdjustmentTable></AdjustmentTable>
    </>
  )
};

export default AdjustmentPage;
