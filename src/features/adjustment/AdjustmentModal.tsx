import { useState } from "react";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { Modal } from "react-bootstrap";
import { editAdjustment } from "../../services/adjustment/editAdjustment";
import { createAdjustment } from "../../services/adjustment/createAdjustment";
import { useAlert } from "../../hook/useAlert";
import AdjustmentForm from "./AdjustmentForm";

interface Props {
  show?: boolean;
  existingData?: Adjustment;
  onClose?: () => void;
  onSuccessfulSave?: () => void;
}

const defaultData: Adjustment = {
  id: "",
  name: "",
  amount: 0,
  percentageByBasePay: 0,
  type: "additional",
};

const AdjustmentModal = ({
  show,
  existingData,
  onClose,
  onSuccessfulSave,
}: Props) => {
  const isEditMode = existingData != undefined;

  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleSave = async (e: Adjustment) => {
    setIsLoading(true);

    const result = isEditMode
      ? await editAdjustment(e)
      : await createAdjustment(e);

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onSuccessfulSave) onSuccessfulSave();
      if (onClose) onClose();
    } else {
      showAlert("Unable to save adjustment.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <Modal show={show}>
        <Modal.Header>
          <h4>{isEditMode ? "Edit Adjustment" : "Add Adjustment"}</h4>
        </Modal.Header>
        <Modal.Body>
          <AdjustmentForm
            onSave={handleSave}
            onCancel={onClose}
            value={existingData ?? defaultData}
            disable={isLoading}
          ></AdjustmentForm>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AdjustmentModal;
