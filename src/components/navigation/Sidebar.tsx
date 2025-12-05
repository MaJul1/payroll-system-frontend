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
  const { active } = useContext(SidebarContext);
  const handleHomeClick = () => {
    navigate("/");
    if (onClose) onClose();
  };
  const handleLedgerClick = () => {
    navigate("/ledger");
    if (onClose) onClose();
  };
  const handleRecordClick = () => {
    navigate("/record");
    if (onClose) onClose();
  };
  const handleAdjustmentClick = () => {
    navigate("/adjustment");
    if (onClose) onClose();
  };
  const handleAccountClick = () => {
    navigate("/account");
    if (onClose) onClose();
  };
  const handleArchiveClick = () => {
    navigate("/archive");
    if (onClose) onClose();
  };
  const handleHrSystemClick = () => {
    navigate("/hr-system");
    if (onClose) onClose();
  };

  return (
    <>
      <Offcanvas show={show} onHide={onClose}>
        <Offcanvas.Header closeButton>
          <a
            href="#"
            className="d-flex align-items-center text-decoration-none text-body mb-0"
            onClick={handleHomeClick}
          >
            <img src="/logo.svg" style={{width: '55px'}} alt="" />
            <div className="fw-bold fs-5 ms-3">SM PAYROLL MANAGEMENT SYSTEM</div>
          </a>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarItem
            className="mb-1"
            iconName="house-door"
            text="Home"
            active={active === "home"}
            onClick={handleHomeClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="table"
            text="Ledger"
            active={active === "ledger"}
            onClick={handleLedgerClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="clock-history"
            text="Record"
            active={active === "record"}
            onClick={handleRecordClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="people-fill"
            text="Human Resource"
            active={active === "hrsystem"}
            onClick={handleHrSystemClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="coin"
            text="Adjustment"
            active={active === "adjustment"}
            onClick={handleAdjustmentClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="archive"
            text="Archived"
            active={active === "archive"}
            onClick={handleArchiveClick}
          ></SidebarItem>
          <SidebarItem
            className="mb-1"
            iconName="person"
            text="Account"
            active={active === "account"}
            onClick={handleAccountClick}
          ></SidebarItem>
          <ThemeTogglerSidebarItem></ThemeTogglerSidebarItem>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Sidebar;
