import LedgerTable from "../features/ledger/LedgerTable"
import { useSidebarActive } from "../hook/useSidebarActive"

const LedgerPage = () => {
  useSidebarActive('ledger');

  return (
    <>
      <h3> Payroll Ledger</h3>
      <hr />
      <LedgerTable archived></LedgerTable>
    </>
  )
}

export default LedgerPage