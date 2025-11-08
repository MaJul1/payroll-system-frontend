import Sidebar from "../components/navigation/Sidebar"
import { useState } from "react";
import Navigationbar from "../components/navigation/Navigationbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  
  return (
    <>
      <Sidebar show={show} onClose={handleClose}></Sidebar>
      <Navigationbar onHamburgerClick={() => setShow(true)}></Navigationbar>
      <div className="container">
        <Outlet></Outlet>
      </div>
    </>
  )
}

export default MainLayout