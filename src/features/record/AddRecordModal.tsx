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
  adjustments: adjustmentOptions,
}: Props) => {
  const options: SelectOption[] =
    adjustmentOptions?.map((e) => ({
      value: e.id,
      label: e.name,
    })) ?? [];

  const [selectedAdjustments, setSelectedAdjustments] = useState<string[]>([]);
  const handleItemClickedAdjustments = (e: string) => {
    if (selectedAdjustments.includes(e)) {
      setSelectedAdjustments(prevItems => prevItems.filter(item => item !== e));
    } else {
      setSelectedAdjustments(prev => [...prev, e]);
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
          <MultiSelectDropdown
            buttonLabel={"Set Additionals"}
            options={options}
            values={selectedAdjustments}
            onItemClicked={handleItemClickedAdjustments}
          ></MultiSelectDropdown>
        </Modal.Body>
        <Modal.Footer>
          <LoadingButton>Save</LoadingButton>
          <Button variant="primary">Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddRecordModal;
