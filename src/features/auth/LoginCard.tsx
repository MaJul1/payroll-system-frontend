import { Card } from "react-bootstrap";
import ThemeTogglerButton from "../../components/theme/ThemeTogglerButton";
import LoginForm from "./LoginForm";

const LoginCard = () => {
  const handleSubmit = (e: any) => {
    console.log(e);
  };

  return (
    <>
      <Card className="shadow-sm mt-5 w-25">
        <Card.Header>
          <div className="d-flex">
            <div className="fw-bold fs-4 me-auto">Payroll System LogIn</div>
            <ThemeTogglerButton></ThemeTogglerButton>
          </div>
        </Card.Header>
        <Card.Body>
          <LoginForm onSubmit={handleSubmit}></LoginForm>
        </Card.Body>
      </Card>
    </>
  );
};

export default LoginCard;
