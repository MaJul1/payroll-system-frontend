import { Offcanvas } from "react-bootstrap";
import LogoPlaceholder from "../LogoPlaceholder";
import SidebarItem from "./SidebarItem";
import ThemeTogglerSidebarItem from "../theme/ThemeTogglerSidebarItem";
import { useContext } from "react";
import { SidebarContext } from "../../context/SidebarContext";
import { useNavigate } from "react-router";

interface Props {
  show?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ show, onClose }: Props) => {
  const navigate = useNavigate();
  const {active}= useContext(SidebarContext);

  return (
    <>
      <Offcanvas show={show} onHide={onClose}>
        <Offcanvas.Header closeButton>
          <a href="#" className="d-flex align-items-center text-decoration-none text-body mb-0">
            <LogoPlaceholder></LogoPlaceholder>
            <div className="fw-bold fs-4 ms-3">PAYROLL SYSTEM</div>
          </a>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarItem className="mb-1" iconName="house-door" text="Home" active={active === 'home'} onClick={() => navigate('/')}></SidebarItem>
          <SidebarItem className="mb-1" iconName="table" text="Ledger" active={active === 'ledger'} onClick={() => navigate('/ledger')}></SidebarItem>
          <SidebarItem className="mb-1" iconName="clock-history" text="Record" active={active === 'record'} onClick={() => navigate('/record')}></SidebarItem>
          <SidebarItem className="mb-1" iconName="coin" text="Adjustment" active={active === 'adjustment'} onClick={() => navigate('/adjustment')}></SidebarItem>
          <SidebarItem className="mb-1" iconName="person" text="Account" active={active === 'account'} onClick={() => navigate('/account')}></SidebarItem>
          <ThemeTogglerSidebarItem></ThemeTogglerSidebarItem>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar