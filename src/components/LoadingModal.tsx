import { Modal, Spinner } from "react-bootstrap";

interface Props {
  show: boolean;
}

const LoadingModal = ({ show }: Props) => {
  return (
    <Modal show={show} size="sm" backdrop="static">
      <Modal.Body>
        <div className="d-flex">
          <Spinner></Spinner>
          <div className="ms-3">
            <h5>Loading...</h5>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default LoadingModal;
