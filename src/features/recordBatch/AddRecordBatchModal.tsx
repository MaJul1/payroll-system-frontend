import { useState } from "react";
import { Modal } from "react-bootstrap";
import { toDate } from "../../utility/toDateConverter";
import { createRecordBatch } from "../../services/recordBatch/createRecordBatch";
import { importRecordBatchFromHR } from "../../services/recordBatch/importRecordBatchFromHR";
import { useAlert } from "../../hook/useAlert";
import RecordBatchForm from "./RecordBatchForm";

interface Props {
  type: "create" | "import";
  show?: boolean;
  onSuccessfulSave?: () => void;
  onClose?: () => void;
}

const AddRecordBatchModal = ({
  show,
  onSuccessfulSave,
  onClose,
  type,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const heading = type === "create" ? "Create Records" : "Import Records";
  const {showAlert} = useAlert();

  const handleSave = async (e: any) => {
    if (isLoading === true) return;
    setIsLoading(true);

    if (toDate(e.startDate) > toDate(e.endDate)) {
      showAlert("Start date should be earlier than end date.");
      setIsLoading(false);
      return;
    }

    const parameters = {
      name: e.name,
      startDate: e.startDate,
      endDate: e.endDate,
    };

    console.log('Creating Record Batch' + parameters);

    const result =
      type === "create"
        ? await createRecordBatch(parameters)
        : await importRecordBatchFromHR(parameters);

    if (result.isSuccessful) {
      if (onClose) onClose();
      if (onSuccessfulSave) onSuccessfulSave();
      setIsLoading(false);
    } else {
      showAlert('Unable to create record batch.');
      setIsLoading(false);
    }
  };

  return (
    <>
      <Modal show={show} backdrop="static">
        <Modal.Header>
          <div className="fw-bold fs-4">{heading}</div>
        </Modal.Header>
        <Modal.Body>
          <RecordBatchForm onSumbit={handleSave} onCancel={onClose} disable={isLoading}></RecordBatchForm>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddRecordBatchModal;
