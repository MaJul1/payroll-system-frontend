import React, { useEffect, useState } from "react";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { Button, Form, Modal } from "react-bootstrap";
import LoadingButton from "../../components/LoadingButton";
import { editAdjustment } from "../../services/adjustment/editAdjustment";
import { createAdjustment } from "../../services/adjustment/createAdjustment";
import { useAlert } from "../../hook/useAlert";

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

const AdjustmentFormModal = ({
  show,
  existingData,
  onClose,
  onSuccessfulSave,
}: Props) => {
  const isEditMode = existingData != undefined;
  const [inputData, setInputData] = useState<Adjustment>(
    existingData ?? defaultData
  );
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert } = useAlert();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputData((prev) => ({
      ...prev,
      [e.target.name]: [e.target.value],
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);

    const result = isEditMode
      ? await editAdjustment(inputData)
      : await createAdjustment(inputData);

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onSuccessfulSave) onSuccessfulSave();
      if (onClose) onClose();
    } else {
      showAlert("Unable to save adjustment.");
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setInputData(existingData ?? defaultData);
    if (onClose) onClose();
  };

  useEffect(() => {
    setInputData(existingData ?? defaultData);
  }, [existingData])

  return (
    <>
      <Modal show={show}>
        <Modal.Header>
          <h4>{isEditMode ? "Edit Adjustment" : "Add Adjustment"}</h4>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="name"
              type="text"
              placeholder="Enter Name Here"
              onChange={handleInputChange}
              value={inputData.name}
            ></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Fix Amount</Form.Label>
            <Form.Control
              name="amount"
              type="number"
              placeholder="Enter amount here"
              onChange={handleInputChange}
              value={inputData.amount}
            ></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="percentageByBasePay"
              type="number"
              placeholder="Enter percentage here"
              onChange={handleInputChange}
              value={inputData.percentageByBasePay}
            ></Form.Control>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <LoadingButton isLoading={isLoading} onClick={handleSave}>
            Save
          </LoadingButton>
          <Button variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AdjustmentFormModal;
