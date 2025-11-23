import { Modal } from "react-bootstrap";
import type { RecordBatch } from "../../types/record/recordBatch";
import { useEffect, useState } from "react";
import { toDate } from "../../utility/toDateConverter";
import { useAlert } from "../../hook/useAlert";
import { editRecordBatch } from "../../services/record/editRecordBatch";
import RecordBatchForm from "./RecordBatchForm";

interface Props {
  data: RecordBatch;
  show?: boolean;
  onClose?: () => void;
  onSuccessfulSave?: () => void;
}

const EditRecordBatchModal = ({
  data,
  show,
  onClose,
  onSuccessfulSave,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleSave = async (e: any) => {
    if (isLoading) return;
    setIsLoading(true);

    if (toDate(e.startDate) > toDate(e.endDate)) {
      setIsLoading(false);
      showAlert("Start date should be earlier than end date.");
      return;
    }

    const newData = data;

    newData.endDate = e.endDate;
    newData.startDate = e.startDate;
    newData.name = e.name;

    const result = await editRecordBatch(newData);

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onClose) onClose();
      if (onSuccessfulSave) onSuccessfulSave();
    } else {
      setIsLoading(false);
      showAlert("There is something wrong.");
    }
  };

  return (
    <>
      <Modal show={show} backdrop="static">
        <Modal.Header>
          <div className="fw-bold fs-4">Edit Record Batch Information</div>
        </Modal.Header>
        <Modal.Body>
          <RecordBatchForm
            onSumbit={handleSave}
            onCancel={onClose}
            value={data}
            disable={isLoading}
          ></RecordBatchForm>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default EditRecordBatchModal;
