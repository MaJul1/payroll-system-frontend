import { Button, Form, InputGroup } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const FormSchema = yup.object({
  username: yup.string().required('Username is required.'),
  password: yup.string().required('Password is required.'),
});

interface FormValues {
  username: string
  password: string
}

interface Props {
  onSubmit: (e: FormValues) => void;
  onCancel: () => void;
}

const LoginForm = ({onSubmit}: Props) => {
  const {register, handleSubmit, formState} = useForm({resolver: yupResolver(FormSchema)});
  const {errors} = formState;
  
  return (
    <>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group>
          <Form.Label>Username</Form.Label>
          <InputGroup className="mb-3">
            <InputGroup.Text id="login-username">
              <i className="bi bi-person"></i>
            </InputGroup.Text>
            <Form.Control
              id="username"
              {...register('username')}
            />
            <Form.Text className="text-danger">
              {errors.username?.message}
            </Form.Text>
          </InputGroup>
        </Form.Group>
        <Form.Group>
          <Form.Label>Password</Form.Label>
          <InputGroup className="mb-3">
            <InputGroup.Text id="login-password">
              <i className="bi bi-key"></i>
            </InputGroup.Text>
            <Form.Control
              id="password"
              {...register('password')}
            />
            <Form.Text className="text-danger">
              {errors.username?.message}
            </Form.Text>
          </InputGroup>
        </Form.Group>
        <Button type="submit" variant="primary">Login</Button>
      </Form>
    </>
  );
};

export default LoginForm;
