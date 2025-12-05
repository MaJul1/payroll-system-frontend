import RecordTable from "../features/record/RecordTable";
import { useSidebar } from "../hook/useSidebar";

const RecordPage = () => {
  useSidebar("record");

  return (
    <>
      <h3>Records</h3>
      <hr />
      <RecordTable></RecordTable>
    </>
  );
};

export default RecordPage;
