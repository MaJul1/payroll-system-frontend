import { Button } from "react-bootstrap";

interface Props {
  onHamburgerClick?: () => void;
}

const Navigationbar = ({onHamburgerClick} : Props) => {
  return (
    <>
      <div className="d-flex bg-body-secondary p-2">
        <Button variant="outline-secondary" onClick={onHamburgerClick}><i className="bi bi-list text-body fs-5"></i></Button>
      </div>
    </>
  )
}

export default Navigationbar