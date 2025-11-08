import { Button } from "react-bootstrap";
import ThemeTogglerButton from "../theme/ThemeTogglerButton";

interface Props {
  onHamburgerClick?: () => void;
}

const Navigationbar = ({ onHamburgerClick }: Props) => {
  return (
    <>
      <div className="bg-body-tertiary ">
        <div className="d-flex container p-2 align-items-center">
          <div className="d-flex me-auto align-items-center">
            <Button variant="outline-secondary" onClick={onHamburgerClick}><i className="bi bi-list text-body fs-5"></i></Button>
            <a className="fw-bold fs-5 ms-3 text-decoration-none text-body" href="#">PAYROLL MANAGEMENT SYSTEM</a>
          </div>
          <div className="">
            <ThemeTogglerButton></ThemeTogglerButton>
            <Button className="ms-1" variant="outline-secondary"><i className="bi bi-person text-body"></i></Button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Navigationbar