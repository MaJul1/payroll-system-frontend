import { Button, Modal } from "react-bootstrap";

interface AlertProps {
  text: string;
  onClose?: () => void;
  show?: boolean;
}

export function AlertModal({ text, onClose, show }: AlertProps) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header className="fw-bold fs-4">System Alert</Modal.Header>
      <Modal.Body>{text}</Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={onClose}>
          Ok
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
