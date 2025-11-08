import { useSidebarActive } from "../hook/useSidebarActive"

const AccountPage = () => {
  useSidebarActive('account');
  
  return (
    <div>AccountPage</div>
  )
}

export default AccountPage