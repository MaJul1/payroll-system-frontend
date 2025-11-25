import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form, InputGroup } from "react-bootstrap";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import type { Adjustment } from "../../types/adjustment/adjustment";
import { useEffect } from "react";

const FormSchema = yup.object({
  name: yup
    .string()
    .min(3, "Minimum of 3 characters required.")
    .max(25, "Maximum of 25 characters required.")
    .required("Name is required."),
  amount: yup
    .number()
    .transform((v, ov) => {
      if (ov === "" || ov === null) return undefined;
      return Number.isNaN(v) ? undefined : v;
    })
    .min(0, "Should be a positive number")
    .required("Amount is required."),
  percentageByBasePay: yup
    .number()
    .min(0, "Should be greater than or equal to 0.")
    .max(100, "should be less than or equal to 100")
    .required("Percentage is required."),
  type: yup
    .mixed<"deduction" | "additional">()
    .oneOf(["deduction", "additional"], "Select valid type.")
    .required("Type is required."),
});

interface FormValue {
  name: string;
  amount: number;
  percentageByBasePay: number;
  type: "deduction" | "additional";
}

interface Props {
  onSave?: (e: Adjustment) => void;
  onCancel?: () => void;
  value?: Adjustment;
  disable?: boolean;
}

const AdjustmentForm = ({ onSave, onCancel, value, disable }: Props) => {
  const { register, handleSubmit, formState, setValue } = useForm({
    resolver: yupResolver(FormSchema),
  });
  const { errors } = formState;

  const onSubmit = (e: FormValue) => {
    const adjustment: Adjustment = {
      id: value?.id ?? "",
      name: e.name,
      amount: e.amount,
      percentageByBasePay: e.percentageByBasePay,
      type: e.type,
    };

    if (onSave) onSave(adjustment);
  };

  useEffect(() => {
    if (value) {
      setValue("amount", value.amount);
      setValue("name", value.name);
      setValue("percentageByBasePay", value.percentageByBasePay);
      setValue("type", value.type);
    }
  }, [value]);

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-2">
        <Form.Label>Name</Form.Label>
        <Form.Control
          id="name"
          type="text"
          placeholder="Enter Name Here"
          {...register("name")}
          disabled={disable}
        ></Form.Control>
        <Form.Text className="text-danger">{errors.name?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Type</Form.Label>
        <Form.Select {...register("type")} disabled={disable}>
          <option value="additional">Additional</option>
          <option value="deduction">Deduction</option>
        </Form.Select>
        <Form.Text className="text-danger">{errors.type?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Fix Amount</Form.Label>
        <Form.Control
          id="amount"
          type="number"
          placeholder="Enter amount here"
          {...register("amount")}
          disabled={disable}
          min={0}
        ></Form.Control>
        <Form.Text className="text-danger">{errors.amount?.message}</Form.Text>
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Precentage</Form.Label>
        <InputGroup>
          <InputGroup.Text>%</InputGroup.Text>
          <Form.Control
            id="percentageByBasePay"
            type="decimal"
            placeholder="Enter percentage here"
            {...register("percentageByBasePay")}
            disabled={disable}
            max={100}
            min={0}
          ></Form.Control>
        </InputGroup>
        <Form.Text className="text-danger">
          {errors.percentageByBasePay?.message}
        </Form.Text>
      </Form.Group>
      <div className="d-flex mt-3 gap-1">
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

export default AdjustmentForm;
