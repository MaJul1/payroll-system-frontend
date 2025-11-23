import RecordBatchTable from "../features/recordBatch/RecordBatchTable";
import { useSidebar } from "../hook/useSidebar";

const RecordPage = () => {
  useSidebar("record");

  return (
    <>
      <h3>Records</h3>
      <hr />
      <RecordBatchTable></RecordBatchTable>
    </>
  );
};

export default RecordPage;
