import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import LoadingButton from "../../components/LoadingButton";
import { toDate } from "../../utility/toDateConverter";
import { createRecordBatch } from "../../services/record/createRecordBatch";
import { importRecordBatchFromHR } from "../../services/record/importRecordBatchFromHR";
import { useAlert } from "../../hook/useAlert";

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
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const heading = type === "create" ? "Create Records" : "Import Records";
  const mainButtonLabel = type === "create" ? "Create" : "Import";
  const {showAlert} = useAlert();

  const handleSave = async () => {
    if (isLoading === true) return;
    setIsLoading(true);

    if (toDate(startDate) > toDate(endDate)) {
      showAlert("Start date should be earlier than end date.");
      setIsLoading(false);
      return;
    }

    const parameters = {
      name: name,
      startDate: toDate(startDate),
      endDate: toDate(endDate),
    };

    if (
      parameters.name.length == 0 ||
      isNaN(parameters.startDate.getDate()) ||
      isNaN(parameters.endDate.getDate())
    ) {
      showAlert('Invalid input.')
      setIsLoading(false);
      return;
    }

    const result =
      type === "create"
        ? await createRecordBatch(parameters)
        : await importRecordBatchFromHR(parameters);

    if (result.isSuccessful) {
      if (onClose) onClose();
      if (onSuccessfulSave) onSuccessfulSave();
      setIsLoading(false);
    } else {
      showAlert('Unable to create record batch.')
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
            {mainButtonLabel}
          </LoadingButton>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddRecordBatchModal;
