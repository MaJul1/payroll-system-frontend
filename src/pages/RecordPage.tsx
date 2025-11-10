import RecordBatchTable from "../features/record/RecordBatchTable";
import { useSidebar } from "../hook/useSidebar";

const RecordPage = () => {
  useSidebar("record");

  return (
    <>
      <h3>Record Page</h3>
      <hr />
      <RecordBatchTable></RecordBatchTable>
    </>
  );
};

export default RecordPage;
