import { Button, Form, Modal } from "react-bootstrap";
import type { Ledger } from "../../types/ledger/ledgerType";
import { useState } from "react";
import LoadingButton from "../../components/LoadingButton";
import { requestArchiveLedgerById } from "../../services/ledger/requestArchiveLedgerById";
import { requestUnarchiveLedgerById } from "../../services/ledger/requestUnarchiveLedgerById";
import { useAlert } from "../../hook/useAlert";

interface Props {
  data: Ledger;
  show?: boolean;
  onClose?: () => void;
  onTrigger?: () => void;
}

const LedgerViewModal = ({ data, show, onClose, onTrigger }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const {showAlert} = useAlert();

  const handleArchive = async () => {
    if (isLoading) return;
    if (!confirm("Are you sure you want to archive this ledger?")) return;

    setIsLoading(true);
    const result = await requestArchiveLedgerById(data.id);

    if (!result.isSuccessful) {
      showAlert('Unable to archive ledger.')
      return;
    }

    if (onTrigger) onTrigger();
    if (onClose) onClose();
    setIsLoading(false);
  };

  const handleUnarchive = async () => {
    if (isLoading) return;
    if (!confirm("Are you sure you want to unarchive this ledger?")) return;

    setIsLoading(true);
    const result = await requestUnarchiveLedgerById(data.id);

    if (!result.isSuccessful) {
      showAlert('Unable to unarchive ledger.');
      return;
    }

    if (onTrigger) onTrigger();
    if (onClose) onClose();
    setIsLoading(false);
  };

  return (
    <>
      <Modal show={show} onHide={onClose} size="xl">
        <Modal.Header>
          <h4 className="me-auto mb-none">Ledger Record</h4>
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
              <Form.Control value={data.additions} disabled />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Deduction</Form.Label>
              <Form.Control value={data.deductions} disabled />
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
          {data.isArchived && (
            <LoadingButton isLoading={isLoading} onClick={handleUnarchive}>
              Unarchive
            </LoadingButton>
          )}
          {!data.isArchived && (
            <LoadingButton isLoading={isLoading} onClick={handleArchive}>
              Archive
            </LoadingButton>
          )}
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default LedgerViewModal;
