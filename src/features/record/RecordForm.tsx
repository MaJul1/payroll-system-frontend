import * as yup from "yup";
import type { Record } from "../../types/record/record";
import { Button, Form, InputGroup } from "react-bootstrap";
import AdjustmentDropdowns from "./AdjustmentDropdowns";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import type { Adjustment } from "../../types/adjustment/adjustment";

const FormSchema = yup.object({
  employeeId: yup
    .string()
    .min(3, "Minimum of 3 characters required.")
    .required("Employee Id is required."),
  employeeFullName: yup
    .string()
    .min(5, "Minimum of 5 characters required.")
    .required("Employee name is required."),
  hoursGarnered: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .typeError("Hourly rate must be a number.")
    .min(0, "Must be >= 0")
    .required("Hourly rate required"),
  overtime: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .typeError("Overtiem is required.")
    .min(0, "Should be positive number.")
    .required("Overtime is required"),
  late: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .typeError("Late is reuquired.")
    .min(0, "Should be positive number.")
    .required("Late is required."),
  hourlyRate: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .typeError("Hourly rate is required.")
    .min(0, "Should be positive number.")
    .required("Hourly rate is required"),
  holiday: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .typeError("Late is reuquired.")
    .min(0, "Should be positive number.")
    .required("Late is required."),
});

interface FormValues {
  employeeId: string;
  employeeFullName: string;
  hoursGarnered: number;
  overtime: number;
  late: number;
  holiday: number;
  hourlyRate: number;
}

interface Props {
  onSave?: (e: Record) => void;
  onCancel?: () => void;
  value?: Record;
  adjustments?: Adjustment[];
  disable?: boolean;
}

const RecordForm = ({
  onSave,
  onCancel,
  value,
  adjustments,
  disable,
}: Props) => {
  const { register, handleSubmit, setValue, formState } = useForm({
    resolver: yupResolver(FormSchema),
  });
  const [adjustmentsId, setAdjustmentsId] = useState<string[]>(
    value?.adjustmentsId ?? []
  );
  const { errors } = formState;

  const addAdjustmentId = (e: string) => {
    if (adjustmentsId.includes(e)) {
      setAdjustmentsId(adjustmentsId.filter((i) => i !== e));
    } else {
      setAdjustmentsId([...adjustmentsId, e]);
    }
  };

  const onSubmit = (e: FormValues) => {
    const record: Record = {
      id: value?.id ?? "",
      employeeId: e.employeeId,
      fullName: e.employeeFullName,
      hoursGarnered: e.hoursGarnered,
      overtime: e.overtime,
      late: e.late,
      hourlyRate: e.hourlyRate,
      holiday: e.holiday,
      adjustmentsId: adjustmentsId,
    };

    if (onSave) onSave(record);
  };

  useEffect(() => {
    if (value) {
      setValue("employeeFullName", value.fullName);
      setValue("employeeId", value.employeeId);
      setValue("hourlyRate", value.hourlyRate);
      setValue("hoursGarnered", value.hoursGarnered);
      setValue("late", value.late);
      setValue("overtime", value.overtime);
      setValue("holiday", value.holiday);
      setAdjustmentsId(value.adjustmentsId);
    }
  }, [value]);

  return (
    <>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col">
            <Form.Group>
              <Form.Label>Employee Id</Form.Label>
              <Form.Control
                disabled={true}
                type="text"
                placeholder=""
                id="employeeId"
                {...register("employeeId")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.employeeId?.message}
              </Form.Text>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Employee Name</Form.Label>
              <Form.Control
                disabled={true}
                type="text"
                placeholder=""
                id="employeeFullName"
                {...register("employeeFullName")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.employeeFullName?.message}
              </Form.Text>
            </Form.Group>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <Form.Group>
              <Form.Label>Hours Garnered</Form.Label>
              <Form.Control
                disabled={true}
                type="number"
                placeholder=""
                id="hoursGarnered"
                {...register("hoursGarnered")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.hoursGarnered?.message}
              </Form.Text>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Hourly Rate</Form.Label>
              <InputGroup>
                <InputGroup.Text id="basic-addon1">₱</InputGroup.Text>
                <Form.Control
                  disabled={true}
                  type="decimal"
                  id="hourlyRate"
                  {...register("hourlyRate")}
                />
              </InputGroup>
              <Form.Text className="text-danger">
                {errors.hourlyRate?.message}
              </Form.Text>
            </Form.Group>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <Form.Group>
              <Form.Label>Overtime</Form.Label>
              <Form.Control
                disabled={true}
                type="number"
                placeholder=""
                id="overtime"
                {...register("overtime")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.overtime?.message}
              </Form.Text>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Late</Form.Label>
              <Form.Control
                disabled={true}
                type="number"
                placeholder=""
                id="late"
                {...register("late")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.late?.message}
              </Form.Text>
            </Form.Group>
          </div>
          <div className="col">
            <Form.Group>
              <Form.Label>Holiday</Form.Label>
              <Form.Control
                disabled={true}
                type="number"
                placeholder=""
                id="holiday"
                {...register("holiday")}
              ></Form.Control>
              <Form.Text className="text-danger">
                {errors.holiday?.message}
              </Form.Text>
            </Form.Group>
          </div>
        </div>
        <div className="d-flex justify-content-between mt-3">
          <AdjustmentDropdowns
            disable={disable}
            adjustments={adjustments ?? []}
            values={adjustmentsId}
            handleItemClickedAdjustment={addAdjustmentId}
          ></AdjustmentDropdowns>
          <div className="d-flex gap-1">
            <Button variant="primary" type="submit" disabled={disable}>
              Save
            </Button>
            <Button variant="secondary" onClick={onCancel} disabled={disable}>
              Cancel
            </Button>
          </div>
        </div>
      </Form>
    </>
  );
};

export default RecordForm;
