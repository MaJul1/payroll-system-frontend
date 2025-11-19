import LoadingButton from "../../components/LoadingButton";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { useEffect, useState } from "react";
import type { Record } from "../../types/record/record";
import AdjustmentDropdowns from "./AdjustmentDropdowns";
import { Button, Form, InputGroup, Modal } from "react-bootstrap";
import { createRecord } from "../../services/record/createRecord";
import { useAlert } from "../../hook/useAlert";
import { editRecord } from "../../services/record/editRecord";

interface Props {
  show?: boolean;
  onSuccessfulSave?: () => void;
  onClose?: () => void;
  adjustments?: Adjustment[];
  toModifyRecord?: Record;
}

const defaultData: Record = {
  id: "",
  employeeId: "",
  employeeFullName: "",
  hoursGarnered: 0,
  overtime: 0,
  late: 0,
  hourlyRate: 0,
  adjustmentsId: [],
};

const WriteRecordModal = ({
  show,
  onSuccessfulSave,
  onClose,
  adjustments,
  toModifyRecord,
}: Props) => {
  const [inputData, setInputData] = useState<Record>({} as Record);
  const [isLoading, setIsLoading] = useState(false);
  const [adjustmentsId, setAdjustmentsId] = useState<string[]>([]);
  const { showAlert } = useAlert();

  const addAdjustmentId = (e: string) => {
    if (adjustmentsId.includes(e)) {
      setAdjustmentsId(adjustmentsId.filter((i) => i !== e));
    } else {
      setAdjustmentsId([...adjustmentsId, e]);
    }
  };

  const handleSave = async () => {
    if (isLoading) return;
    setIsLoading(true);

    const newRecord = { ...inputData, adjustmentsId: adjustmentsId };

    const result = toModifyRecord
      ? await editRecord(newRecord)
      : await createRecord(newRecord);

    if (result.isSuccessful) {
      handleClose();
      setIsLoading(false);
      if (onSuccessfulSave) onSuccessfulSave();
    } else {
      showAlert("Unable to create new record.");
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setInputData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setInputData(toModifyRecord ?? defaultData);
    setAdjustmentsId(toModifyRecord?.adjustmentsId ?? []);
    if (onClose) onClose();
  };

  useEffect(() => {
    setInputData(toModifyRecord ?? defaultData);
    setAdjustmentsId(toModifyRecord?.adjustmentsId ?? [] );
  }, [toModifyRecord])

  return (
    <>
      <Modal show={show} size="lg" onHide={handleClose} backdrop="static">
        <Modal.Header>
          <h4>{toModifyRecord ? "Edit Record" : "Add New Record"}</h4>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col">
              <Form.Group>
                <Form.Label>Employee Id</Form.Label>
                <Form.Control
                  type="text"
                  placeholder=""
                  name="employeeId"
                  value={inputData.employeeId}
                  onChange={handleChange}
                ></Form.Control>
              </Form.Group>
            </div>
            <div className="col">
              <Form.Group>
                <Form.Label>Employee Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder=""
                  name="employeeFullName"
                  value={inputData.employeeFullName}
                  onChange={handleChange}
                ></Form.Control>
              </Form.Group>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <Form.Group>
                <Form.Label>Hours Garnered</Form.Label>
                <Form.Control
                  type="number"
                  placeholder=""
                  name="hoursGarnered"
                  value={inputData.hoursGarnered}
                  onChange={handleChange}
                ></Form.Control>
              </Form.Group>
            </div>
            <div className="col">
              <Form.Group>
                <Form.Label>Hourly Rate</Form.Label>
                <InputGroup className="mb-3">
                  <InputGroup.Text id="basic-addon1">₱</InputGroup.Text>
                  <Form.Control
                    type="number"
                    name="hourlyRate"
                    value={inputData.hourlyRate}
                    onChange={handleChange}
                  />
                </InputGroup>
              </Form.Group>
            </div>
            <div className="col">
              <Form.Group>
                <Form.Label>Overtime</Form.Label>
                <Form.Control
                  type="number"
                  placeholder=""
                  name="overtime"
                  value={inputData.overtime}
                  onChange={handleChange}
                ></Form.Control>
              </Form.Group>
            </div>
            <div className="col">
              <Form.Group>
                <Form.Label>Late</Form.Label>
                <Form.Control
                  type="number"
                  placeholder=""
                  name="late"
                  value={inputData.late}
                  onChange={handleChange}
                ></Form.Control>
              </Form.Group>
            </div>
          </div>
          <AdjustmentDropdowns
            adjustments={adjustments ?? []}
            values={adjustmentsId}
            handleItemClickedAdjustment={addAdjustmentId}
          ></AdjustmentDropdowns>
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

export default WriteRecordModal;
