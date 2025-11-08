import { useContext, useEffect } from "react"
import { SidebarContext } from "../context/SidebarContext"

const AccountPage = () => {
  const {setActive} = useContext(SidebarContext);

  useEffect(() => {
    setActive('account');
  }, []);
  
  return (
    <div>AccountPage</div>
  )
}

export default AccountPage