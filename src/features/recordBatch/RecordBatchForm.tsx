import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import type { RecordBatch } from "../../types/record/recordBatch";
import { useEffect } from "react";

const FormSchema = yup.object({
  name: yup.string().required("Name is required"),
  startDate: yup
    .date()
    .max(new Date(), "Future date is not allowed.")
    .required("Start date is required."),
  endDate: yup
    .date()
    .max(new Date(), "Future date is not allowed.")
    .required("End date is required."),
});

interface FormValues {
  name: string;
  startDate: Date;
  endDate: Date;
}

interface Props {
  onSumbit: (e: FormValues) => void
  onCancel?: () => void
  value?: RecordBatch
  disable?: boolean
}

const RecordBatchForm = ({ onSumbit, onCancel, value, disable}: Props) => {
  const { register, handleSubmit, formState, setValue} = useForm({
    resolver: yupResolver(FormSchema),
  });
  const { errors } = formState;

  useEffect(() => {
    if (value) {
      setValue('name', value.name);
      setValue('startDate', value.startDate);
      setValue('endDate', value.endDate);
    }
  }, [value])

  return (
    <Form onSubmit={handleSubmit(onSumbit)}>
      <Form.Group className="mb-3" controlId="name">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" {...register("name")} disabled={disable} />
        <Form.Text className="text-danger">{errors.name?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="startDate">
        <Form.Label>Start Date Cycle</Form.Label>
        <Form.Control type="date" {...register("startDate")} disabled={disable} />
        <Form.Text className="text-danger">{errors.startDate?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-3" controlId="endDate">
        <Form.Label>End Date Cycle</Form.Label>
        <Form.Control type="date" {...register("endDate")} disabled={disable} />
        <Form.Text className="text-danger">{errors.endDate?.message}</Form.Text>
      </Form.Group>
      <div className="d-flex justify-content-end gap-3">
        <Button variant="primary" type="submit" disabled={disable}>
          Save
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={disable}>Cancel</Button>
      </div>
    </Form>
  );
};

export default RecordBatchForm;
