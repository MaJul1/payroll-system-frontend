import { useState } from "react"
import LoadingButton from "../../components/LoadingButton"
import { requestLogin } from "../../services/authentication/RequestLogin";
import { AlertModal } from "../../components/AlertModal";
import { useNavigate } from "react-router";

interface Props {
  username: string;
  password: string;
}


const UserLoginButton = ({ username, password }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAllertMessage] = useState('');
  const navigate = useNavigate();

  const handleOnClick = async () => {
    if (isLoading) return;

    if (username.length == 0 || password.length == 0) {
      setAllertMessage('Empty username or password is not allowed.')
      setShowAlert(true);
      return;
    }

    setIsLoading(true);
    const result = await requestLogin(username, password)

    if (result.isSuccessful == true) {
      navigate('/');
    }
    else {
      setAllertMessage('Login Unsuccessful');
      setShowAlert(true);
    }
  }

  const handleCloseAlert = () => {
    setIsLoading(false);
    setShowAlert(false);
  }

  return (
    <>
      <LoadingButton isLoading={isLoading} onClick={handleOnClick}>LogIn</LoadingButton>
      <AlertModal show={showAlert} text={alertMessage} onClose={handleCloseAlert}></AlertModal>
    </>
  )
}

export default UserLoginButton