import { Button } from "react-bootstrap";
import ThemeTogglerButton from "../theme/ThemeTogglerButton";
import { useNavigate } from "react-router";

interface Props {
  onHamburgerClick?: () => void;
}

const Navigationbar = ({ onHamburgerClick }: Props) => {
  const navigate = useNavigate();

  const handleClickPersonButton = () => navigate("/account");
  const handleHomeClickButton = () => navigate("/");

  return (
    <>
      <div className="bg-body-tertiary ">
        <div className="d-flex container py-2 align-items-center">
          <div className="d-flex me-auto align-items-center">
            <Button variant="outline-secondary" onClick={onHamburgerClick}>
              <i className="bi bi-list text-body fs-5"></i>
            </Button>
            <a
              className="fw-bold fs-5 ms-3 text-decoration-none text-body d-sm-block d-none"
              href="#"
              onClick={handleHomeClickButton}
            >
              SM PAYROLL MANAGEMENT SYSTEM
            </a>
            <a
              className="fw-bold fs-5 ms-3 text-decoration-none text-body d-block d-sm-none"
              href="#"
              onClick={handleHomeClickButton}
            >
              PAYROLL SYSTEM
            </a>
          </div>
          <div className="">
            <ThemeTogglerButton></ThemeTogglerButton>
            <Button
              className="ms-1"
              variant="outline-secondary"
              onClick={handleClickPersonButton}
            >
              <i className="bi bi-person text-body"></i>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigationbar;
