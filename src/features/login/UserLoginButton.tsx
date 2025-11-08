import { useState } from "react"
import LoadingButton from "../../components/LoadingButton"
import { ExecuteLogin } from "../../services/LoginApi";
import { AlertModal } from "../../components/AlertModal";

interface Props {
  username: string;
  password: string;
}


const UserLoginButton = ({ username, password }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAllertMessage] = useState('');

  const handleOnClick = async () => {
    if (isLoading) return;

    if (username.length == 0 || password.length == 0) {
      alert('Empty username or password is not allowed');
      return;
    }

    setIsLoading(true);
    const result = await ExecuteLogin(username, password)

    if (result.isSuccessful == true) {
      //TODO: route to main page.
      setAllertMessage('Login Successfully');
      setShowAlert(true);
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