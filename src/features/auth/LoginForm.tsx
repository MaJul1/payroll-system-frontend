import { Button, Form, InputGroup } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const FormSchema = yup.object({
  username: yup.string().required("Username is required."),
  password: yup.string().required("Password is required."),
});

interface FormValues {
  username: string;
  password: string;
}

interface Props {
  onSubmit: (e: FormValues) => void;
}

const LoginForm = ({ onSubmit }: Props) => {
  const { register, handleSubmit, formState } = useForm({
    resolver: yupResolver(FormSchema),
  });
  const { errors } = formState;

  return (
    <>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3">
          <Form.Label>Username</Form.Label>
          <InputGroup>
            <InputGroup.Text id="login-username">
              <i className="bi bi-person"></i>
            </InputGroup.Text>
            <Form.Control id="username" {...register("username")} />
          </InputGroup>
          <Form.Text className="text-danger">
            {errors.username?.message}
          </Form.Text>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <InputGroup>
            <InputGroup.Text id="login-password">
              <i className="bi bi-key"></i>
            </InputGroup.Text>
            <Form.Control id="password" {...register("password")} type="password"/>
          </InputGroup>
          <Form.Text className="text-danger">
            {errors.password?.message}
          </Form.Text>
        </Form.Group>
        <Button type="submit" variant="primary">
          Login
        </Button>
      </Form>
    </>
  );
};

export default LoginForm;
