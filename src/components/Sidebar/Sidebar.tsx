import { useContext, useState } from "react";
import NavigationItem from "./NavigationItem";
import "./Sidebar.css";
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";

type activeNavItem =
  | "dashboard"
  | "ledger"
  | "record"
  | "bonus"
  | "deductions"
  | "account";

const activeDictionary: Partial<Record<string, activeNavItem>> = {
  "/": "dashboard",
  "/ledger": "ledger",
  "/deductions": "deductions",
  "/bonus": "bonus",
  "/account": "account",
  "/record": "record"
};

const Sidebar = () => {
  const location = useLocation();
  const initialActive = activeDictionary[location.pathname] ?? "dashboard";
  const [activeNav, setActiveNav] = useState<activeNavItem>(initialActive);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const themeToggler = theme === 'light' ? <NavigationItem name="Dark Mode" icon='moon' onClick={toggleTheme}></NavigationItem> : <NavigationItem name="Light Mode" icon='sun' onClick={toggleTheme}></NavigationItem>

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

  const recordNavItemClicked = () => {
    setActiveNav("record");
    navigate("/record")
  }

  const handleHomeClick = () => {
    setActiveNav('dashboard');
    navigate('/');
  }

  return (
    <>
      <div className="sidebar bg-body-secondary p-3 ">
        <a href="#" className="d-flex align-items-center gap-3 text-decoration-none text-dark-emphasis" onClick={handleHomeClick}>
          <div className="logo-holder p-1 bg-secondary rounded"></div>
          <p className="h4 m-0">Payroll System</p>
        </a>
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
            icon="clock-history"
            active={activeNav === "record"}
            onClick={recordNavItemClicked}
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
          {themeToggler}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
