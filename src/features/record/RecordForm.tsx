import * as yup from "yup";
import type { Record } from "../../types/record/record";
import { Form, InputGroup } from "react-bootstrap";
import AdjustmentDropdowns from "./AdjustmentDropdowns";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";

const FormSchema = yup.object({
  employeeId: yup
    .string()
    .min(3, "Minimum of 3 characters required.")
    .required("Employee Id is required."),
  employeeFullName: yup
    .string()
    .min(5, "Minimum of 5 characters required.")
    .required("Employee name is required."),
  hoursGarnered: yup.number().positive("Should be positive number.").required(),
  overtime: yup.number().positive("Should be positive number.").required(),
  late: yup.number().positive("Should be positive number.").required(),
  hourlyRate: yup.number().positive("Should be positive number.").required(),
});

interface FormValues {
  employeeId: string;
  employeeFullName: string;
  hoursGarnered: number;
  overtime: number;
  late: number;
  hourlyRate: number;
  adjustmentsId: string[];
}

interface Props {
  onSave: (e: FormValues) => void;
  onCancel: () => void;
  value?: Record;
}

const RecordForm = ({onSave, onCancel, value}: Props) => {
  const { register, handleSubmit } = useForm({
    resolver: yupResolver(FormSchema),
  });
  const [adjustmentsId, setAdjustmentsId] = useState<string[]>(value?.adjustmentsId ?? []);

  const addAdjustmentId = (e: string) => {
    if (adjustmentsId.includes(e)) {
      setAdjustmentsId(adjustmentsId.filter((i) => i !== e));
    } else {
      setAdjustmentsId([...adjustmentsId, e]);
    }
  };

  return (
    <>
      <Form>
        <div className="row">
          <div className="col">
            <Form.Group>
              <Form.Label>Employee Id</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                id="employeeId"
                {...register("employeeId")}
              ></Form.Control>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Employee Name</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                id="employeeFullName"
                {...register("employeeFullName")}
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
                id="hoursGarnered"
                {...register("hoursGarnered")}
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
                  id="hourlyRate"
                  {...register("hourlyRate")}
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
                id="overtime"
                {...register("overtime")}
              ></Form.Control>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Late</Form.Label>
              <Form.Control
                type="number"
                placeholder=""
                id="late"
                {...register("late")}
              ></Form.Control>
            </Form.Group>
          </div>
        </div>
      </Form>
      <AdjustmentDropdowns
        adjustments={adjustments ?? []}
        values={adjustmentsId}
        handleItemClickedAdjustment={addAdjustmentId}
      ></AdjustmentDropdowns>
    </>
  );
};

export default RecordForm;
