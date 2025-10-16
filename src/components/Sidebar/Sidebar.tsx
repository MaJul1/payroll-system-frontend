import NavigationItem from "./NavigationItem";
import "./Sidebar.css";
type activeNavItem = 'dashboard' | 'ledger' | 'bonus' | 'deductions' | 'account';

interface Props {
  active: activeNavItem
};

const Sidebar = (props : Props) => {
  return (
    <>
      <div className="sidebar bg-body-secondary p-3 ">
        <div className="d-flex align-items-center gap-3">
          <div className="logo-holder p-1 bg-secondary rounded"></div>
          <p className="h4 m-0">Payroll System</p>
        </div>
        <hr />
        <div>
          <NavigationItem name="Dashboard" icon="speedometer2" active={props.active === "dashboard"}></NavigationItem>
          <NavigationItem name="Ledger" icon="table" active={props.active === "ledger"}></NavigationItem>
          <NavigationItem name="Bonus" icon="cash" active={props.active === "bonus"}></NavigationItem>
          <NavigationItem name="Deductions" icon="coin" active={props.active === "deductions"}></NavigationItem>
          <NavigationItem name="Account" icon="person" active={props.active === "account"}></NavigationItem>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
