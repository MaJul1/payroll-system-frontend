import RecordBatchCollection from "../features/record/RecordBatchCollection";
import { useSidebar } from "../hook/useSidebar";

const RecordPage = () => {
  useSidebar("record");

  return (
    <>
      <h3>Record Page</h3>
      <hr />
      <RecordBatchCollection></RecordBatchCollection>
    </>
  );
};

export default RecordPage;
