import { useState } from "react";
import NavigationItem from "./NavigationItem";
import "./Sidebar.css";
import { useLocation, useNavigate } from "react-router-dom";

type activeNavItem =
  | "dashboard"
  | "ledger"
  | "employee"
  | "record"
  | "bonus"
  | "deductions"
  | "account";

const activeDic: Partial<Record<string, activeNavItem>> = {
  "/": "dashboard",
  "/ledger": "ledger",
  "/deductions": "deductions",
  "/bonus": "bonus",
  "/account": "account",
  "/employee": "employee",
  "/record": "record"
};

const Sidebar = () => {
  const location = useLocation();
  const initialActive = activeDic[location.pathname] ?? "dashboard";
  const [activeNav, setActiveNav] = useState<activeNavItem>(initialActive);
  const navigate = useNavigate();

  const dashboardNavItemClicked = () => {
    setActiveNav("dashboard");
    navigate("/");
  };

  const ledgerNavItemClicked = () => {
    setActiveNav("ledger");
    navigate("/ledger");
  };

  const bonusNavItemClicked = () => {
    setActiveNav("bonus");
    navigate("/bonus");
  };

  const deductionsNavItemClicked = () => {
    setActiveNav("deductions");
    navigate("/deductions");
  };

  const accountNavItemClicked = () => {
    setActiveNav("account");
    navigate("/account");
  };

  const employeeNavItemClicked = () => {
    setActiveNav("employee");
    navigate("/employee")
  }

  const recordNavItemClicked = () => {
    setActiveNav("record");
    navigate("/record")
  }

  return (
    <>
      <div className="sidebar bg-body-secondary p-3 ">
        <div className="d-flex align-items-center gap-3">
          <div className="logo-holder p-1 bg-secondary rounded"></div>
          <p className="h4 m-0">Payroll System</p>
        </div>
        <hr />
        <div>
          <NavigationItem
            name="Dashboard"
            icon="speedometer2"
            active={activeNav === "dashboard"}
            onClick={dashboardNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Ledger"
            icon="table"
            active={activeNav === "ledger"}
            onClick={ledgerNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Record"
            icon="table"
            active={activeNav === "record"}
            onClick={recordNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Employee"
            icon="table"
            active={activeNav === "employee"}
            onClick={employeeNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Bonus"
            icon="cash"
            active={activeNav === "bonus"}
            onClick={bonusNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Deductions"
            icon="coin"
            active={activeNav === "deductions"}
            onClick={deductionsNavItemClicked}
          ></NavigationItem>
          <NavigationItem
            name="Account"
            icon="person"
            active={activeNav === "account"}
            onClick={accountNavItemClicked}
          ></NavigationItem>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
