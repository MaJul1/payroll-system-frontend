import { Button, Form, Modal, Table } from "react-bootstrap";
import type { Ledger } from "../../types/ledger/ledgerType";
import { useEffect, useState } from "react";
import LoadingButton from "../../components/LoadingButton";
import { requestArchiveLedgerById } from "../../services/ledger/requestArchiveLedgerById";
import { requestUnarchiveLedgerById } from "../../services/ledger/requestUnarchiveLedgerById";
import { useAlert } from "../../hook/useAlert";
import { formatDateString } from "../../utility/toStringDateConverter";
import type { ImmutableAdjustments } from "../../types/adjustment/immutableAdjustments";
import { parsePeso, toPeso } from "../../utility/currencyFormatHelper";

interface Props {
  data: Ledger;
  show?: boolean;
  onClose?: () => void;
  onTrigger?: () => void;
}

const LedgerViewModal = ({ data, show, onClose, onTrigger }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleArchive = async () => {
    if (isLoading) return;
    if (!confirm("Are you sure you want to archive this ledger?")) return;

    setIsLoading(true);
    const result = await requestArchiveLedgerById(data.id);

    if (!result.isSuccessful) {
      showAlert("Unable to archive ledger.");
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
      showAlert("Unable to unarchive ledger.");
      return;
    }

    if (onTrigger) onTrigger();
    if (onClose) onClose();
    setIsLoading(false);
  };

  let additionalAdjustments: ImmutableAdjustments[] =
    data.adjustments === undefined
      ? []
      : data.adjustments.filter((i) => i.type == "additional");
  let deductionAdjustments: ImmutableAdjustments[] =
    data.adjustments === undefined
      ? []
      : data.adjustments.filter((i) => i.type == "deduction");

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
              <Form.Label>Start Date Cutoff</Form.Label>
              <Form.Control
                value={formatDateString(new Date(data.startDate))}
                disabled
              />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>End Date Cutoff</Form.Label>
              <Form.Control
                value={formatDateString(new Date(data.endDate))}
                disabled
              />
            </Form.Group>
            <Form.Group className="mb-3 col">
              <Form.Label>Date Added</Form.Label>
              <Form.Control
                value={formatDateString(new Date(data.creationDate))}
                disabled
              />
            </Form.Group>
          </div>
          <Table className="mt-5" bordered>
            <tbody>
              <tr>
                <th>Base Pay</th>
                <th>{toPeso(data.basePay)}</th>
              </tr>
              <tr>
                <th colSpan={2} className="text-center">
                  Commisions and Bonuses
                </th>
              </tr>
              {additionalAdjustments.map((a, indx) => (
                <tr key={indx}>
                  <td>{a.name}</td>
                  <td>{toPeso(a.amount)}</td>
                </tr>
              ))}
              <tr>
                <th>Total Gross Pay</th>
                <th>{data.grossPay}</th>
              </tr>
              <tr>
                <th colSpan={2} className="text-center">
                  Deductions
                </th>
              </tr>
              {deductionAdjustments.map((a, indx) => (
                <tr key={indx}>
                  <td>{a.name}</td>
                  <td>{toPeso(a.amount)}</td>
                </tr>
              ))}
              <tr>
                <th>Total Net Pay</th>
                <th>{data.netPay}</th>
              </tr>
            </tbody>
          </Table>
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
