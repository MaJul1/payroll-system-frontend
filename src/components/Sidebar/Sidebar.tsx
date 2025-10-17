import { useState } from "react";
import NavigationItem from "./NavigationItem";
import "./Sidebar.css";
import { Link } from "react-router-dom";
type activeNavItem = 'dashboard' | 'ledger' | 'bonus' | 'deductions' | 'account';

const Sidebar = () => {
  const [activeNav, setActiveNav] = useState<activeNavItem>('dashboard');

  const dashboardNavItemClicked = () => {
    setActiveNav('dashboard');
  }

  const ledgerNavItemClicked = () => {
    setActiveNav('ledger');
  }

  const bonusNavItemClicked = () => {
    setActiveNav('bonus');
  }

  const deductionsNavItemClicked = () => {
    setActiveNav('deductions');
  }

  const accountNavItemClicked = () => {
    setActiveNav('account');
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
          <NavigationItem name="Dashboard" icon="speedometer2" active={activeNav === "dashboard"} onClick={dashboardNavItemClicked}></NavigationItem>
          <NavigationItem name="Ledger" icon="table" active={activeNav === "ledger"} onClick={ledgerNavItemClicked}></NavigationItem>
          <NavigationItem name="Bonus" icon="cash" active={activeNav === "bonus"} onClick={bonusNavItemClicked}></NavigationItem>
          <NavigationItem name="Deductions" icon="coin" active={activeNav === "deductions"} onClick={deductionsNavItemClicked}></NavigationItem>
          <NavigationItem name="Account" icon="person" active={activeNav === "account"} onClick={accountNavItemClicked}></NavigationItem>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
