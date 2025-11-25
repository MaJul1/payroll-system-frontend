import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const FormSchema = yup.object({
  newPassword: yup.string().min(8, 'New Password must be atleast 8 characters.').max(64,'New password must be at most 64 characters.').required("New password is required."),
  currentPassword: yup.string().required("Current password is required."),
});

interface FormValue {
  newPassword: string;
  currentPassword: string;
}

interface Props {
  onSave?: (newPassowrd: string, currentPassword: string) => void;
  onCancel?: () => void;
  disable?: boolean;
}

const ChangePasswordForm = ({ onSave, onCancel, disable }: Props) => {
  const { register, handleSubmit, formState } = useForm({
    resolver: yupResolver(FormSchema),
  });

  const { errors } = formState;

  const handleSave = (e: FormValue) => {
    if (onSave) onSave(e.newPassword, e.currentPassword);
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
  };

  return (
    <>
      <Form onSubmit={handleSubmit(handleSave)}>
        <Form.Group className="mb-3">
          <Form.Label>Current Password</Form.Label>
          <Form.Control
            type="text"
            {...register("currentPassword")}
            disabled={disable}
          ></Form.Control>
          <Form.Text className="text-danger">
            {errors.currentPassword?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>New Password</Form.Label>
          <Form.Control
            type="text"
            {...register("newPassword")}
            disabled={disable}
          ></Form.Control>
          <Form.Text className="text-danger">
            {errors.newPassword?.message}
          </Form.Text>
        </Form.Group>
        <Button
          variant="primary"
          type="submit"
          disabled={disable}
          className="me-1"
        >
          Save
        </Button>
        <Button variant="secondary" onClick={handleCancel} disabled={disable}>
          Cancel
        </Button>
      </Form>
    </>
  );
};

export default ChangePasswordForm;
