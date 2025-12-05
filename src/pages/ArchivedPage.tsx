import LedgerTable from "../features/ledger/LedgerTable";
import { useSidebar } from "../hook/useSidebar";

const ArchivedPage = () => {
  useSidebar("archive");

  return (
    <>
      <h3> Archived Payroll Ledger</h3>
      <hr />
      <LedgerTable archived></LedgerTable>
    </>
  );
};

export default ArchivedPage;
