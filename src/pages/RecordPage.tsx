import RecordBatchCards from "../features/record/RecordBatchCards";
import { useSidebar } from "../hook/useSidebar";

const RecordPage = () => {
  useSidebar("record");

  return (
    <>
      <h3>Record Page</h3>
      <hr />
      <RecordBatchCards></RecordBatchCards>
    </>
  );
};

export default RecordPage;
