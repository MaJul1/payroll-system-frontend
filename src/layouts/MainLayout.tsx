import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";

const MainLayout = () => {
  return (
    <div className="d-flex">
      <Sidebar></Sidebar>
      <main className="p-4 w-100">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default MainLayout;
