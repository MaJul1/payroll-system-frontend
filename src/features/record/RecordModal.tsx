import type { Adjustment } from "../../types/adjustment/adjustment";
import { useState } from "react";
import type { Record } from "../../types/record/record";
import { Modal } from "react-bootstrap";
import { createRecord } from "../../services/record/createRecord";
import { useAlert } from "../../hook/useAlert";
import { editRecord } from "../../services/record/editRecord";
import RecordForm from "./RecordForm";

interface Props {
  show?: boolean;
  onSuccessfulSave?: () => void;
  onClose?: () => void;
  adjustments?: Adjustment[];
  toModifyRecord?: Record;
  batchId: string;
}

const defaultData: Record = {
  id: "",
  employeeId: "",
  fullName: "",
  hoursGarnered: 0,
  overtime: 0,
  late: 0,
  holiday: 0,
  hourlyRate: 0,
  adjustmentsId: [],
};

const RecordModal = ({
  show,
  onSuccessfulSave,
  onClose,
  adjustments,
  toModifyRecord,
  batchId
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleSave = async (e: Record) => {
    if (isLoading) return;
    setIsLoading(true);

    const result = toModifyRecord ? await editRecord(e) : await createRecord({
      batchId: batchId,
      record: e
    });

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onClose) onClose();
      if (onSuccessfulSave) onSuccessfulSave();
    } else {
      showAlert("Unable to save record.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <Modal show={show} size="lg" onHide={onClose} backdrop="static">
        <Modal.Header>
          <h4>{toModifyRecord ? "Edit Record" : "Add New Record"}</h4>
        </Modal.Header>
        <Modal.Body>
          <RecordForm
            onSave={handleSave}
            onCancel={onClose}
            adjustments={adjustments}
            value={toModifyRecord ?? defaultData}
            disable={isLoading}
          ></RecordForm>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default RecordModal;
