import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form } from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import type { RecordBatch } from "../../types/record/recordBatch";
import { useEffect } from "react";

const FormSchema = yup.object({
  name: yup.string().min(3, 'Type at least 3 characters.').required("Name is required"),
  startDate: yup
    .date()
    .max(new Date(), "Future date is not allowed.")
    .required("Start date is required."),
  endDate: yup
    .date()
    .max(new Date(), "Future date is not allowed.")
    .required("End date is required.")
    .min(yup.ref('startDate'), 'End date must be on or after start date.'),
});

interface FormValues {
  name: string;
  startDate: Date;
  endDate: Date;
}

interface Props {
  onSumbit: (e: FormValues) => void;
  onCancel?: () => void;
  value?: RecordBatch;
  disable?: boolean;
}

const RecordBatchForm = ({ onSumbit: onSubmit, onCancel, value, disable }: Props) => {
  const { register, handleSubmit, formState, setValue, control ,setError} = useForm({
    resolver: yupResolver(FormSchema),
  });
  const { errors } = formState;

  useEffect(() => {
    if (value) {
      setValue("name", value.name);
      setValue("startDate", value.startDate);
      setValue("endDate", value.endDate);
    }
  }, [value]);

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3" controlId="name">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" {...register("name")} disabled={disable} />
        <Form.Text className="text-danger">{errors.name?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="startDate">
        <Form.Label>Start Date Cycle</Form.Label>
        <Controller
          name="startDate"
          control={control}
          render={({ field }) => (
            <Form.Control
              type="date"
              value={field.value ? field.value.toISOString().split("T")[0] : ""}
              onChange={(e) => field.onChange(new Date(e.target.value))}
              disabled={disable}
            ></Form.Control>
          )}
        ></Controller>
        <Form.Text className="text-danger">
          {errors.startDate?.message}
        </Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="endDate">
        <Form.Label>End Date Cycle</Form.Label>
        <Controller
          name="endDate"
          control={control}
          render={({ field }) => (
            <Form.Control
              type="date"
              value={field.value ? field.value.toISOString().split("T")[0] : ""}
              onChange={(e) => field.onChange(new Date(e.target.value))}
              disabled = {disable}
            ></Form.Control>
          )}
        ></Controller>
        <Form.Text className="text-danger">{errors.endDate?.message}</Form.Text>
      </Form.Group>
      <div className="d-flex justify-content-end gap-3">
        <Button variant="primary" type="submit" disabled={disable}>
          Save
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={disable}>
          Cancel
        </Button>
      </div>
    </Form>
  );
};

export default RecordBatchForm;
