import { Button, Modal } from "react-bootstrap";
import type { LedgerType } from "../../types/ledger/LedgerType"

interface Props {
  data: LedgerType;
  show?: boolean;
  onClose? : () => void;
};

const LedgerViewModal = ({data, show, onClose}: Props) => {
  return (
    <>
      <Modal show={show} onHide={onClose}>
        <Modal.Header>Ledger Record</Modal.Header>
        <Modal.Body>
          {data.id};
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default LedgerViewModal