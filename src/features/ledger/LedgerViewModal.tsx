import { Button, Form, Modal } from "react-bootstrap";
import type { LedgerType } from "../../types/ledger/LedgerType"

interface Props {
  data: LedgerType;
  show?: boolean;
  onClose?: () => void;
};

const LedgerViewModal = ({ data, show, onClose }: Props) => {
  return (
    <>
      <Modal show={show} onHide={onClose} size="xl">
        <Modal.Header>
          <div className="d-flex w-100 align-items-center">
            <h4 className="me-auto mb-none">Ledger Record</h4>
            {data.isArchived && <i className="bi bi-archive fs-4"></i>}
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Ledger ID</Form.Label>
              <Form.Control value={data.id} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Employee ID</Form.Label>
              <Form.Control value={data.employeeId} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Employee Name</Form.Label>
              <Form.Control value={data.fullName} disabled />
            </Form.Group>
          </div>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Additional</Form.Label>
              <Form.Control value={data.additional} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Deduction</Form.Label>
              <Form.Control value={data.deduction} disabled />
            </Form.Group>
          </div>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Gross Pay</Form.Label>
              <Form.Control value={data.grossPay} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Net Pay</Form.Label>
              <Form.Control value={data.netPay} disabled />
            </Form.Group>
          </div>
          <div className="row">
            <Form.Group className="mb-3 col">
              <Form.Label>Start Date Cycle</Form.Label>
              <Form.Control value={data.startDate} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>End Date Cycle</Form.Label>
              <Form.Control value={data.endDate} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Date Added</Form.Label>
              <Form.Control value={data.creationDate} disabled />
            </Form.Group>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default LedgerViewModal