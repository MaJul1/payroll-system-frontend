import { useSidebarActive } from "../hook/useSidebarActive"

const LedgerPage = () => {
  useSidebarActive('ledger');

  return (
    <div>LedgerPage</div>
  )
}

export default LedgerPage