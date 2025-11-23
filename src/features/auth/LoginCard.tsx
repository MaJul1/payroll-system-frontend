import { Card } from "react-bootstrap";
import ThemeTogglerButton from "../../components/theme/ThemeTogglerButton";
import LoginForm from "./LoginForm";
import { useState } from "react";
import LoadingModal from "../../components/LoadingModal";
import { requestLogin } from "../../services/authentication/requestLogin";
import { useNavigate } from "react-router";
import { useAlert } from "../../hook/useAlert";

const LoginCard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const {showAlert} = useAlert();
  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    setIsLoading(true);

    const result = await requestLogin(e.username, e.password);

    if (result.isSuccessful) {
      setIsLoading(false);
      navigate('/');
    } else {
      setIsLoading(false);
      showAlert('Unable to log in.');
    }
  };

  return (
    <>
      <LoadingModal show={isLoading}></LoadingModal>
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
