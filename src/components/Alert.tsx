import { useState } from "react"
import { Button, Modal } from "react-bootstrap"

interface AlertProps {
  text: string;
  onClose?: () => void;
  showInitially?: boolean;
}

export function Alert({ text, onClose, showInitially = true }: AlertProps) {
  const [show, setShow] = useState(showInitially);

  const handleClose = () => {
    setShow(false);
    onClose?.();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Body>{text}</Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>Ok</Button>
      </Modal.Footer>
    </Modal>
  );
}