import { useContext, useEffect } from "react"
import { SidebarContext } from "../context/SidebarContext"

const LedgerPage = () => {
  const {setActive} = useContext(SidebarContext);
  
  useEffect(() => {
    setActive('ledger');
  }, [])

  return (
    <div>LedgerPage</div>
  )
}

export default LedgerPage