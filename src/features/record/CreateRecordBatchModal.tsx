import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import LoadingButton from "../../components/LoadingButton";
import { CreateRecordBatch } from "../../services/RecordApi";
import { toDate } from "../../utility/DateConverter";

interface Props {
  show?: boolean;
  onSuccessfulSave?: () => void;
  onClose?: () => void;
}

const CreateRecordBatchModal = ({show, onSuccessfulSave, onClose}: Props) => {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if(isLoading === true) return;
    setIsLoading(true);

    if(toDate(startDate) > toDate(endDate)) {
      alert('Start date should be earlier than end date.');
      setIsLoading(false);
      return;
    }

    const result = await CreateRecordBatch({
      name: name,
      startDate: toDate(startDate),
      endDate: toDate(endDate)
    });

    if (result.isSuccessful){
      if(onClose) onClose();
      if(onSuccessfulSave) onSuccessfulSave();
      setIsLoading(false);
    } else {
      alert('Unable to create record batch.');
      setIsLoading(false);
    }
  }

  return (
    <>
      <Modal show={show} backdrop="static">
        <Modal.Header>
          <div className="fw-bold fs-4">Create New Record Batch</div>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Input name here." value={name} onChange={(e) => setName(e.target.value)}/>
          </Form.Group>
          <Form.Group className="mb-3" controlId="startDate">
            <Form.Label>Start Date Cycle</Form.Label>
            <Form.Control type="date" placeholder="Input name here." value={startDate} onChange={(e) => setStartDate(e.target.value)}/>
          </Form.Group>
          <Form.Group className="mb-3" controlId="endDate">
            <Form.Label>End Date Cycle</Form.Label>
            <Form.Control type="date" placeholder="Input name here." value={endDate} onChange={(e) => setEndDate(e.target.value)}/>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <LoadingButton isLoading={isLoading} onClick={handleSave}>Save</LoadingButton>
          <Button variant="secondary" onClick={onClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default CreateRecordBatchModal;
