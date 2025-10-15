import NavigationItem from "./NavigationItem";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <>
      <div className="sidebar bg-body-secondary p-3 ">
        <div className="d-flex align-items-center gap-3">
          <div className="logo-holder p-1 bg-secondary rounded"></div>
          <p className="h4 m-0">Payroll System</p>
        </div>
        <hr />
        <div>
          <NavigationItem name="Dashboard" icon="speedometer2" active></NavigationItem>
          <NavigationItem name="Ledger" icon="table"></NavigationItem>
          <NavigationItem name="Bonus" icon="cash"></NavigationItem>
          <NavigationItem name="Deductions" icon="coin"></NavigationItem>
          <NavigationItem name="Account" icon="person"></NavigationItem>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
