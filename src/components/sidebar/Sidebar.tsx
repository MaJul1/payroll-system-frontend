import { Offcanvas } from "react-bootstrap";
import LogoPlaceholder from "../LogoPlaceholder";
import SidebarItem from "./SidebarItem";

interface Props {
  show?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ show, onClose}: Props) => {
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
          <SidebarItem iconName="speedometer" text="Dashboard" active></SidebarItem>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar