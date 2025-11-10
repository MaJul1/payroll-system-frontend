import LedgerTable from "../features/ledger/LedgerTable";
import { useSidebar } from "../hook/useSidebar";

const LedgerPage = () => {
  useSidebar("ledger");

  return (
    <>
      <h3> Payroll Ledger</h3>
      <hr />
      <LedgerTable></LedgerTable>
    </>
  );
};

export default LedgerPage;
