import {
  Button,
  Form,
  InputGroup,
  Modal,
  type FormControlProps,
} from "react-bootstrap";
import LoadingButton from "../../components/LoadingButton";
import type { Adjustment } from "../../types/adjustment/adjustment";
import MultiSelectDropdown from "../../components/MultiSelectDropdown";
import type { SelectOption } from "../../components/type";
import { useState } from "react";
import type { Record } from "../../types/record/record";

interface Props {
  show?: boolean;
  onSuccessfulSave?: () => {};
  onClose?: () => {};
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
  additionalsId: [],
  deductionsId: [],
};

const WriteRecordModal = ({
  show,
  onSuccessfulSave,
  onClose,
  adjustments,
  toModifyRecord,
}: Props) => {
  const [inputData, setInputData] = useState<Record>(
    toModifyRecord ?? defaultData
  );
  const [isLoading, setIsLoading] = useState(false);
  const handleSave = () => {
    if (isLoading) return;
    setIsLoading(true);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    if (type === "number") {
      const cleaned = value.replace(/^0+(?=\d)/, "");

      setInputData((prev) => ({
        ...prev,
        [name]: cleaned === "" ? null : Number(cleaned),
      }));

      return;
    }

    setInputData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
      <Modal show={show} size="lg">
        <Modal.Header>
          <h4>Add New Record</h4>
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
                  value={inputData.hoursGarnered ?? ""}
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
          <div className="d-flex gap-2 mt-3">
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
          <Button variant="secondary">Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default WriteRecordModal;
