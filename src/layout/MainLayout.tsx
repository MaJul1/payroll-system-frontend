import Sidebar from "../components/navigation/Sidebar";
import { useState } from "react";
import Navigationbar from "../components/navigation/Navigationbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const handleClose = () => setShowSidebar(false);

  return (
    <>
      <Sidebar show={showSidebar} onClose={handleClose}></Sidebar>
      <Navigationbar
        onHamburgerClick={() => setShowSidebar(true)}
      ></Navigationbar>
      <div className="container mt-3">
        <Outlet></Outlet>
      </div>
    </>
  );
};

export default MainLayout;
