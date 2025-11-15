import { Button, Form, Modal } from "react-bootstrap";
import LoadingButton from "../../components/LoadingButton";
import type { Adjustment } from "../../types/adjustment/adjustment";
import MultiSelectDropdown from "../../components/MultiSelectDropdown";
import type { SelectOption } from "../../components/type";
import { useState } from "react";

interface Props {
  show?: boolean;
  onSuccessfulSave?: () => {};
  onClose?: () => {};
  adjustments?: Adjustment[];
}

const AddRecordModal = ({
  show,
  onSuccessfulSave,
  onClose,
  adjustments,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const handleSave = () => {
    if (isLoading) return;
    setIsLoading(true);
  };

  const additionalsOption: SelectOption[] =
    adjustments
      ?.filter((e) => e.type === "additional")
      .map((e) => ({
        value: e.id,
        label: e.name,
      })) ?? [];

  const deductionOptions: SelectOption[] =
    adjustments
      ?.filter((e) => e.type === "deduction")
      .map((e) => ({
        value: e.id,
        label: e.name,
      })) ?? [];

  const [additionalAdjustments, setAdditionalAdjustments] = useState<string[]>(
    []
  );
  const handleItemClickedAdditionalAdjustments = (e: string) => {
    if (additionalAdjustments.includes(e)) {
      setAdditionalAdjustments((prevItems) =>
        prevItems.filter((item) => item !== e)
      );
    } else {
      setAdditionalAdjustments((prev) => [...prev, e]);
    }
  };

  const [deductionAdjustments, setDeductionAdjustments] = useState<string[]>(
    []
  );
  const handleItemClickedDeductionAdjusments = (e: string) => {
    if (deductionAdjustments.includes(e)) {
      setDeductionAdjustments((prevItems) =>
        prevItems.filter((item) => item !== e)
      );
    } else {
      setDeductionAdjustments((prev) => [...prev, e]);
    }
  };

  return (
    <>
      <Modal show={show}>
        <Modal.Header>
          <h4>Add New Record</h4>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Employee Id</Form.Label>
            <Form.Control type="text" placeholder=""></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Employee Name</Form.Label>
            <Form.Control type="text" placeholder=""></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Hours Garnered</Form.Label>
            <Form.Control type="number" placeholder=""></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Hourly Rate</Form.Label>
            <Form.Control type="number" placeholder=""></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Overtime</Form.Label>
            <Form.Control type="number" placeholder=""></Form.Control>
          </Form.Group>
          <Form.Group>
            <Form.Label>Late</Form.Label>
            <Form.Control type="number" placeholder=""></Form.Control>
          </Form.Group>
          <div className="d-flex gap-2">
            <MultiSelectDropdown
              buttonLabel={"Set Additionals"}
              options={additionalsOption}
              values={additionalAdjustments}
              onItemClicked={handleItemClickedAdditionalAdjustments}
            ></MultiSelectDropdown>
            <MultiSelectDropdown
              buttonLabel={"Set Deductions"}
              options={deductionOptions}
              values={deductionAdjustments}
              onItemClicked={handleItemClickedDeductionAdjusments}
            ></MultiSelectDropdown>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <LoadingButton isLoading={isLoading} onClick={handleSave}>
            Save
          </LoadingButton>
          <Button variant="primary">Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddRecordModal;
