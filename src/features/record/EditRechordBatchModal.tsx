import { Button, Form, Modal } from "react-bootstrap";
import type { RecordBatch } from "../../types/record/recordBatch";
import { useState } from "react";
import LoadingButton from "../../components/LoadingButton";
import { toDate } from "../../utility/toDateConverter";
import { useAlert } from "../../hook/useAlert";
import { editRecordBatch } from "../../services/record/editRecordBatch";

interface Props {
  data: RecordBatch;
  show?: boolean,
  onClose?: () => void;
  onSuccessfulSave?: (newData: RecordBatch) => void
}

const EditRechordBatchModal = ({ data, show, onClose, onSuccessfulSave}: Props) => {
  const [name, setName] = useState(data.name);
  const [startDate, setStartDate] = useState(data.startDate);
  const [endDate, setEndDate] = useState(data.endDate);
  const [isLoading, setIsLoading] = useState(false);
  const {showAlert} = useAlert();

  const handleSave = async () => {
    if(isLoading) return;
    setIsLoading(true);

    if (name.length == 0 || isNaN(toDate(endDate).getDate()) || isNaN(toDate(startDate).getDate())) {
      setIsLoading(false);
      showAlert('Invalid Input');
      return;
    }

    if (toDate(startDate) > toDate(endDate)) {
      setIsLoading(false);
      showAlert('Start date should be earlier than end date.')
      return;
    };

    const newData = data;

    newData.endDate = endDate;
    newData.startDate = startDate;
    newData.name = name;

    const result = await editRecordBatch(newData);

    if (result.isSuccessful) {
      setIsLoading(false);
      if (onClose) onClose();
      if (onSuccessfulSave) onSuccessfulSave(newData);
    } else {
      setIsLoading(false);
      showAlert('There is something wrong.')
    };
  }

  const handleClose = () => {
    setName(data.name);
    setStartDate(data.startDate);
    setEndDate(data.endDate);

    if(onClose) onClose();
  }
  
  return (
    <>
      <Modal show={show} backdrop="static">
        <Modal.Header>
          <div className="fw-bold fs-4">Edit Record Batch Information</div>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Input name here."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="startDate">
            <Form.Label>Start Date Cycle</Form.Label>
            <Form.Control
              required
              type="date"
              placeholder="Input name here."
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="endDate">
            <Form.Label>End Date Cycle</Form.Label>
            <Form.Control
              required
              type="date"
              placeholder="Input name here."
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <LoadingButton isLoading={isLoading} onClick={handleSave}>
            Save
          </LoadingButton>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditRechordBatchModal;
