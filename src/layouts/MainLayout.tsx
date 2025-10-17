import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar/Sidebar"

const MainLayout = () => {
  return (
    <div className="p-3 d-flex">
        <Sidebar></Sidebar>
        <Outlet></Outlet>
    </div>
  )
}

export default MainLayout